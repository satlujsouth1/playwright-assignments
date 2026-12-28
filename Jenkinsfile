pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    environment {
        CI = 'true'
    }

    options {
        timeout(time: 60, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '20'))
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/satlujsouth1/playwright-assignments.git'
            }
        }

        stage('Install dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Run Playwright tests') {
            steps {
                bat 'npx playwright test --config playwright.a6.config.js'
            }
        }
    }

    post {
        always {
            publishHTML(target: [
                reportName           : 'Playwright Report',
                reportDir            : 'playwright-report-a6',
                reportFiles          : 'index.html',
                keepAll              : true,
                alwaysLinkToLastBuild: true,
                allowMissing         : false
            ])
            archiveArtifacts artifacts: 'playwright-report-a6/**, test-results/**', allowEmptyArchive: true
        }
        success {
            echo 'All Playwright tests passed'
        }
        failure {
            echo 'Playwright tests failed - check the Playwright Report'
        }
    }
}
