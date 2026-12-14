pipeline {
    agent any

    tools {
        nodejs 'node24'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {
        stage('Instalar libs') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Executar Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Executar Build') {
            steps {
                sh 'npm run build'
            }
        }
    }
}


