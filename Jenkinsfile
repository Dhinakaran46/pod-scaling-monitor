pipeline {
    agent any

    environment{
        DOCKER_IMAGE ='Dhinakaran46/pod-scaling-monitor'
    }

    stages {
        stage('checkout') {
            steps {
                checkout scm
            }
        }
        stage('Install Dependencies'){
            steps{
                bat 'npm install'
            }
        }
        stage('push to Docker Hub'){
            steps{
                withCredentials([
                    usernamePassword(
                        credentialsId:'dockerhub-credentials',
                        usernameVariable:'DOcKER_USER',
                        passwordVariable:'DOCKER_PASS'
                    )
                ]){
                    bat 'echo %DOCKER_PASS%| docker login -u %DOCKER_USER% --password-stdin'
                    bat 'docker push %DOCKER_IMAGE%:%BUILD_NUMBER%'
                    bat 'docker push %DOCKER_IMAGE%:latest'
                }
            }
        }
    }
}
post{
    always {
        echo 'pipeline Execution completed'
    }
}
