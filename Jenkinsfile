pipeline {
  agent any

  tools {
    nodejs 'node-22'
  }

  environment {
    CI = 'true'
    NX_DAEMON = 'false'
    NODE_ENV = 'test'
  }

  options {
    timestamps()
    disableConcurrentBuilds()
    buildDiscarder(logRotator(numToKeepStr: '20'))
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install') {
      steps {
        sh 'npm ci'
      }
    }

    stage('Lint') {
      steps {
        sh 'npm run lint'
      }
    }

    stage('Test') {
      steps {
        sh 'npm test'
      }
    }

    stage('Build') {
      steps {
        sh 'npm run build'
      }
    }

    stage('Package API') {
      when {
        branch 'main'
      }
      steps {
        sh 'tar -czf api-dist.tgz apps/api/dist package.json package-lock.json'
        archiveArtifacts artifacts: 'api-dist.tgz', fingerprint: true
      }
    }

    stage('Deploy') {
      when {
        branch 'main'
      }
      steps {
        withCredentials([string(credentialsId: 'demo-api-deploy-token', variable: 'DEPLOY_TOKEN')]) {
          sh './scripts/deploy-api.sh api-dist.tgz'
        }
      }
    }
  }

  post {
    always {
      junit allowEmptyResults: true, testResults: '**/test-results/*.xml'
    }
  }
}
