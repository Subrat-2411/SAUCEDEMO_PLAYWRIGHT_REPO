pipeline {
    agent any
    
    options {
        timestamps()
        timeout(time: 1, unit: 'HOURS')
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }
    
    environment {
        NODE_ENV = 'test'
        PLAYWRIGHT_JUNIT_OUTPUT_NAME = 'test-results/junit.xml'
    }
    
    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out code...'
                checkout scm
            }
        }
        
        stage('Install Dependencies') {
            steps {
                echo 'Installing npm dependencies...'
                sh 'npm install'
                sh 'npx playwright install'
            }
        }
        
        stage('Run Tests') {
            steps {
                echo 'Running Playwright tests in parallel (Chrome, Firefox, WebKit)...'
                sh 'npm test'
            }
        }
        
        stage('Generate Reports') {
            steps {
                echo 'HTML and JUnit reports generated'
                publishHTML([
                    reportDir: 'Test_reports',
                    reportFiles: 'index.html',
                    reportName: 'Playwright HTML Report',
                    keepAll: true
                ])
            }
        }
    }
    
    post {
        always {
            echo 'Archiving test results and screenshots...'
            archiveArtifacts artifacts: 'Test_reports/**', allowEmptyArchive: true
            archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true
            junit 'test-results/**/*.xml', allowEmptyResults: true
        }
        
        success {
            echo '✓ All tests passed successfully!'
        }
        
        failure {
            echo '✗ Tests failed. Check screenshots in Test_reports/Screenshot'
            archiveArtifacts artifacts: 'Test_reports/Screenshot/**', allowEmptyArchive: true
        }
    }
}
