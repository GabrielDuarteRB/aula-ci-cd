pipeline {
    agent {
        docker {
            image 'node:24'
            args '-e HOME=/tmp'
        }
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
