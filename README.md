# Skydecor Dubai — Product Launch Web App

A fully functional dynamic web application for **Skydecor Dubai** — built to showcase and launch their product catalog online. The platform features product listings, QR code generation per product, lead management, and a robust backend API — all containerized with Docker for seamless deployment.

---

## Project Overview

Skydecor Dubai is a surfaces and laminates brand. This web app serves as their primary digital presence for the Dubai market, enabling:

- 🏢 Dynamic product catalog with categories and subcategories
- 📱 QR code generation per product (links to PDFs, images, product pages)
- 📋 Lead management (showroom enquiries, product enquiries, job applications)
- 🔒 Secure backend API with JWT authentication
- 🗄️ PostgreSQL database with full migration support
- 🐳 Fully containerized with Docker Compose

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express.js |
| Templating | EJS |
| Database | PostgreSQL 15 |
| ORM | Sequelize v6 (migrations) |
| Containerization | Docker, Docker Compose |
| DB Admin | pgAdmin 4 |
| Authentication | JWT |
| QR Generation | qrcode / custom pipeline |
| PDF Generation | Puppeteer |
| Environment | WSL2 / Ubuntu |

---

## Folder Structure

```
skydecor-dubai-web/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js               # DB credentials
│   │   │   ├── index.js            # Config entry point
│   │   │   └── sequelize.js        # Sequelize CLI config
│   │   ├── controllers/            # Route controllers
│   │   ├── middleware/             # Auth, error handling
│   │   ├── migrations/             # Database migrations
│   │   ├── models/
│   │   │   ├── index.js            # Model loader
│   │   │   └── qrcode.js           # QRCode model
│   │   ├── seeders/                # Database seeders
│   │   ├── helper/                 # Utility functions
│   │   └── views/                  # EJS templates
│   ├── app.js
│   ├── index.js
│   ├── Dockerfile
│   ├── .sequelizerc
│   └── package.json
├── docker-compose.yml
├── .env.development
├── .env.example
└── README.md
```

---

## Setup & Installation

### Prerequisites

- [Docker](https://www.docker.com/) & Docker Compose installed
- Node.js 20+ (for running CLI commands locally)
- Git

### 1. Clone the repository

```bash
git clone git@github.com:Jhadevloper4035/skydecor-dubai-webapp.git
cd skydecor-dubai-webapp
```

### 2. Create environment file

```bash
cp .env.example .env.development
```

Fill in your values:

```env
# App
NODE_ENV=development
PORT=5000

# Database
DB_NAME=web-app
DB_USER=skydecor
DB_PASSWORD=your_password
DB_HOST=postgres
DB_PORT=5432

# Auth
JWT_SECRET=your_jwt_secret
```

### 3. Start all services

```bash
docker compose up -d
```

### 4. Run database migrations

```bash
docker exec -it skydecor-dubai-web-backend-1 npx sequelize-cli db:migrate
```

### 5. (Optional) Seed the database

```bash
docker exec -it skydecor-dubai-web-backend-1 npx sequelize-cli db:seed:all
```

App is now running at **http://localhost:5000** ✅

---

## Docker Setup

### Services

| Service | URL | Description |
|---|---|---|
| Backend API | http://localhost:5000 | Node.js Express server |
| pgAdmin | http://localhost:8888 | Database GUI |
| PostgreSQL | localhost:5432 | Database |

### pgAdmin Login

```
Email:    user@example.com
Password: strong-password
```

### Useful Docker Commands

```bash
# Start all services
docker compose up -d

# Stop all services
docker compose down

# Stop and remove orphan containers
docker compose down --remove-orphans

# View backend logs
docker logs -f skydecor-dubai-web-backend-1

# Rebuild backend after Dockerfile changes
docker compose up -d --build backend
```

---

## Database Migrations

This project uses **Sequelize migrations** for all schema changes.

```bash
# Run all pending migrations
docker exec -it skydecor-dubai-web-backend-1 npx sequelize-cli db:migrate

# Rollback last migration
docker exec -it skydecor-dubai-web-backend-1 npx sequelize-cli db:migrate:undo

# Rollback all migrations
docker exec -it skydecor-dubai-web-backend-1 npx sequelize-cli db:migrate:undo:all

# Generate a new migration
docker exec -it skydecor-dubai-web-backend-1 npx sequelize-cli migration:generate --name your-migration-name
```

---

## Git Workflow

```bash
# Create a new feature branch
git checkout -b feature/your-feature

# Commit your work
git add .
git commit -m "your commit message"

# Merge into main
git checkout main
git merge feature/your-feature

# Push to remote
git push origin main
```

---

## License

Private — Skydecor Dubai. All rights reserved.