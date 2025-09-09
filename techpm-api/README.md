# Project Management API

## Overview

A modular CRUD API for managing **Users, Projects, and Tasks** using Node.js (Express) and MySQL.
Designed with modular routes (`/api/users`, `/api/projects`, `/api/tasks`) and a normalized relational schema.

---

## Project Structure

```
techpm.sql
techpm-api/
  app.js
  db.js
  routes/
    users.js
    projects.js
    tasks.js
  package.json
  README.md
```

---

## ⚙️ Setup Instructions

### 1. Database Setup

```bash
mysql -u root -p < techpm.sql
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Server

```bash
npm run dev
```

(Default port: **4000**)

---

## API Endpoints

### Users

* `POST /api/users` → Create new user
  **Body:** `{ "name": "Alice", "email": "alice@pm.com", "role": "manager" }`
* `GET /api/users` → List all users

### Projects

* `POST /api/projects` → Create new project
  **Body:** `{ "name": "AI Tool", "description": "ML pipeline", "start_date": "2025-09-01" }`
* `GET /api/projects` → List all projects

### Tasks

* `POST /api/tasks` → Create new task
  **Body:** `{ "project_id": 1, "title": "Set up DB", "assigned_to": 2, "status": "todo" }`
* `GET /api/tasks` → List all tasks

---

## Tech Stack

* Node.js + Express
* MySQL (via `mysql2/promise`)
* REST API design with modular routes

---

