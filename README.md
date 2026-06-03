# My Guest

MyGuest is an AI-powered guest check-in platform designed for hospitality businesses. The application captures guest documents, extracts relevant information, and streamlines the registration process.

---

## Features

### Current Features

- Capture guest documents using device camera
- Upload passport, ID card, or PDF documents
- AI-powered document information extraction
- Guest registration workflow
- PostgreSQL database integration
- Dockerized backend services
- Responsive dashboard interface

### Planned Features

- Scanner integration [TBD]
- Guest search by phone number
- Guest search by booking reference
- Check-in history
- Registration number generation
- Reporting and analytics
- Multi-property support

---

# Architecture

```text
Frontend (React + Vite)
        |
        |
      Nginx
        |
        |
Backend API (FastAPI)
        |
        |
Extract Info Service (FastAPI + Gemini)
        |
        |
PostgreSQL
```

---

# Project Structure

```text
guest-check-in/

├── frontend/
│   ├── src/
│   └── Dockerfile
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── db/
│   │   └── main.py
│   └── Dockerfile
│
├── extract_info_service/
│   ├── routes/
│   ├── services/
│   └── main.py
│
├── nginx/
│   └── default.conf
│
└── docker-compose.yml
```

---

# Prerequisites

Install:

- Docker Desktop
- Git
- Node.js 20+ (optional for local frontend development)

---

# Environment Variables

## Extract Info Service

Create:

```text
extract_info_service/.env
```

Example:

```env
GEMINI_API_KEY=YOUR_API_KEY
```

---

# Running the Application

## Start All Services

```bash
docker compose up --build
```

## Run in Background

```bash
docker compose up -d --build
```

---

# Services

## Frontend

```text
http://localhost
```

or

```text
http://<your-local-ip>
```

Example:

```text
http://192.168.1.100
```

---

## Backend

```text
http://localhost:5001
```

Health check:

```text
http://localhost:5001/health
```

---

## Extract Info Service

Internal Docker service.

Runs on:

```text
http://extract_info_service:8091
```

---

## PostgreSQL

```text
Host: localhost
Port: 5432

Database: phoenix <org name>
User: phoenix
Password: phoenix@123
```

---

# Database Access

Connect using psql:

```bash
docker exec -it guest-check-in-postgres-1 psql -U phoenix -d phoenix
```

Useful commands:

```sql
\dt
```

List tables.

```sql
SELECT * FROM guests;
```

View guests.

```sql
\d guests
```

Describe table.

---

# Development Workflow

## View Logs

```bash
docker compose logs -f
```

Backend only:

```bash
docker compose logs -f backend
```

Extract service:

```bash
docker compose logs -f extract_info_service
```

---

## Rebuild Services

```bash
docker compose down
docker compose up --build
```

---

## Rebuild Without Cache

```bash
docker compose build --no-cache
docker compose up
```

---

# Registration Workflow

```text
Capture Document
       ↓
Information Extraction
       ↓
Guest Registration
       ↓
Save Registration
       ↓
Generate Registration Number
       ↓
Store Guest Record
```

---

# Coding Guidelines

## Backend

- Routes contain endpoints only
- Business logic belongs in services
- Database access belongs in repositories
- Models contain SQLAlchemy entities
- Schemas contain Pydantic DTOs

## Frontend

- Components remain presentational
- API calls belong in api modules
- Shared state managed via Context
- Keep business logic in utility modules

---

# Git Ignore

Important folders already excluded:

```text
node_modules/
__pycache__/
venv/
.env
postgres_data/
dist/
build/
```

---

# Future Enhancements

- Registration sequence generation
- Guest lookup
- Booking integration
- Scanner support
- Audit logs
- Reporting dashboard
- Multi-property management

---

# Technology Stack

Frontend

- React
- Vite
- React Router
- Lucide Icons

Backend

- FastAPI
- SQLAlchemy
- PostgreSQL

AI

- Google Gemini

Infrastructure

- Docker
- Docker Compose
- Nginx

```

```
