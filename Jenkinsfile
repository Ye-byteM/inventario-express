pipeline {
    agent any

    environment {
        IMAGE_NAME = 'inventario-express'
    }

    stages {
        stage('Validación del código') {
            steps {
                sh 'npm run validate'
            }
        }
        stage('1. Instalación de dependencias') {
            steps {
                sh 'npm ci'
            }
        }
        stage('2. Ejecución de pruebas') {
            steps {
                sh 'npm test'
            }
        }
        stage('3. Construcción del proyecto') {
            steps {
                sh 'npm run build'
                archiveArtifacts artifacts: 'dist/**'
            }
        }
        stage('4. Construcción de imagen Docker') {
            steps {
                sh 'docker build -t $IMAGE_NAME:$BUILD_NUMBER .'
                sh 'docker images $IMAGE_NAME'
            }
        }
        stage('5. Despliegue simulado') {
            steps {
                sh 'echo "Desplegando $IMAGE_NAME:$BUILD_NUMBER en entorno simulado..."'
                sh 'echo "Despliegue simulado completado correctamente"'
            }
        }
    }

    post {
        success { echo 'Pipeline finalizado con éxito' }
        failure { echo 'Pipeline fallido: no se despliega. Revisar la etapa marcada en rojo.' }
    }
}
