# NexusFinance – Enterprise Digital Banking Platform

**Assignment:** NexusFinance
**Author:** Dinakar . K

## 1. Problem Statement

Financial institutions need secure and reliable digital banking applications that allow customers to access accounts, review transactions, transfer funds, and use banking services online. This assignment implements and deploys a digital banking platform with a frontend, backend API, and supporting infrastructure.

## 2. Solution Approach

NexusFinance is a full-stack application with a React frontend and a Node.js/TypeScript backend. PostgreSQL provides persistent data storage, while Redis supports caching and related backend operations. Docker Compose builds and runs the application services.

Implemented application areas include authentication, accounts, transactions, loans, payments, and financial analytics.

## 3. Technologies and Dependencies

- Frontend: React and TypeScript
- Backend: Node.js, TypeScript, and Express
- Database: PostgreSQL 15
- Cache: Redis 7
- Package management: Yarn Berry 4
- Containerization: Docker and Docker Compose
- Infrastructure configuration: Terraform
- Orchestration resources: Kubernetes manifests
- Monitoring configuration: Prometheus
- Runtime requirement: Node.js 18.12 or later
- Package manager requirement: Yarn 3.6 or later

## 4. Setup Instructions

### Prerequisites

Install Git, Docker, Docker Compose, Node.js, and Corepack.

### Clone the repository

    git clone https://github.com/manodinakar007-spec/capstone-project-.git
    cd capstone-project-

### Configure environment variables

    corepack enable
    cp .env.example .env

Review `.env` and configure the database, Redis, authentication, and other required application settings. Do not commit `.env` or expose credentials.

### Install dependencies

    yarn install

## 5. Execution Steps

Build and start the application:

    docker compose -f infrastructure/docker/docker-compose.yml up -d --build

Check the running containers:

    docker compose -f infrastructure/docker/docker-compose.yml ps

Access the application using the EC2 public address:

- Frontend: `http://<EC2_PUBLIC_IP>:3000`
- Backend API: `http://<EC2_PUBLIC_IP>:7007`

Backend health endpoints:

- `/healthz/live`
- `/healthz/ready`

For database initialization, use the migration and seed scripts defined in the backend workspace package configuration.

## 6. Application Workflow

1. A customer opens the web application.
2. The customer signs in through the authentication interface.
3. The frontend communicates with the backend API.
4. The backend processes requests and accesses PostgreSQL and Redis.
5. Account, transaction, loan, payment, and analytics data are returned to the frontend.
6. Docker Compose manages the application and supporting service containers.

## 7. Deployment

The application was built and deployed on an AWS EC2 Ubuntu instance using Docker Compose.

The deployed environment includes the React frontend, Node.js backend, PostgreSQL database, and Redis containers.

The frontend and backend images built successfully. The service containers reached healthy status, and the application login flow was tested through the deployed frontend.

Before deploying to another host, review the frontend API base URL and backend CORS configuration and update them for that environment. Configure production secrets securely rather than using development defaults.

## 8. API Documentation

The backend exposes versioned API routes under `/api/v1`.

| Area | API route |
|---|---|
| Authentication | `/api/v1/auth` |
| Accounts | `/api/v1/accounts` |
| Transactions | `/api/v1/transactions` |
| Loans | `/api/v1/loans` |
| Payments | `/api/v1/payments` |
| Analytics | `/api/v1/analytics` |

The backend also provides `/healthz/live`, `/healthz/ready`, and `/metrics`. Refer to the backend route files under `packages/backend/src` for implemented methods and request details.

## 9. Current Implementation Notes

- PostgreSQL migrations and seed scripts were executed successfully.
- The database was populated with demonstration users, accounts, transactions, and loan data.
- Backend and frontend Docker images built successfully.
- PostgreSQL, Redis, backend, and frontend containers reached healthy status in the deployed environment.
- The frontend was opened and the login flow was tested.
- Automated test commands reported that no tests were found; a comprehensive automated test suite is not included.
- The GitHub Actions workflow contains CI checks, but some steps tolerate failures. A successful workflow run does not prove every check passed.
- The deployment workflow contains simulated deployment steps; it does not perform a complete automated production deployment.
- The Kubernetes directory contains backend Deployment and HPA manifests, not a complete Kubernetes deployment configuration.
- The Terraform directory contains a VPC module; it does not provision the complete application infrastructure.
- Prometheus configuration and alert rules are included. A complete monitoring stack, including all referenced exporters and Grafana dashboard assets, is not provided.
- Review environment variables, credentials, network access, and application URLs before using the project outside the demonstrated EC2 environment.

## 10. Assignment Submission Details

**Assignment:** NexusFinance
**Author:** Dinakar . K
**Project:** Enterprise Digital Banking Platform
**Source project:** https://github.com/Skillfyme-R/DevOps-Capstone-Projects
**Submission repository:** https://github.com/manodinakar007-spec/capstone-project-

This repository contains the Project 1 implementation, infrastructure files, application source code, and project documentation for the NexusFinance assignment.
