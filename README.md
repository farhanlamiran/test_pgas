# PGAS Programming Test

A simple web application for managing **Departments, Employees, and Spendings** with reporting and export features.

This project was built as part of a programming test for **PT PGAS Solution**.

---

# Tech Stack

* Next.js (App Router)
* PostgreSQL
* Docker Compose (for database)
* TailwindCSS + shadcn/ui
* Bare SQL Query

---

# Features

* Login with role (Admin / User)
* CRUD Departments
* CRUD Employees
* CRUD Spendings
* Search employee & department
* Spending report
* Filter spending by value range
* Export report to Excel
* Export report to PDF

---

# Requirements

Make sure you have installed:

* Node.js >= 18
* pnpm / npm
* Docker + Docker Compose

---

# 1. Clone Repository

```bash
git clone https://github.com/farhanlamiran/test_pgas.git
cd test_pgas
```

---

# 2. Start PostgreSQL with Docker

Run PostgreSQL using Docker Compose.

```bash
docker compose up -d
```

This will start a PostgreSQL container with the following configuration:

```
Host: localhost
Port: 5432
Database: pgas_test
User: postgres
Password: postgres
```

---

# 3. Create Database Tables

After PostgreSQL is running, inject the SQL file:

```bash
psql -h localhost -U postgres -d pgas_test -f src/sql/query.sql
```

Password:

```
postgres
```

This SQL file will:

* create tables
* insert dummy data
* provide example queries required by the test

---

# 4. Configure Environment Variables

Create a file:

```
.env.local
```

Add the database connection:

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/pgas_test
```

---

# 5. Install Dependencies

```bash
pnpm install
```

or

```bash
npm install
```

---

# 6. Run Development Server

```bash
pnpm dev
```

or

```bash
npm run dev
```

Open the application:

```
http://localhost:3000
```

---

# 7. Login Credentials

Use the dummy users provided in the database.

Admin

```
username: admin
password: admin
```

User

```
username: user
password: user
```

Role permissions:

Admin

* Create
* Read
* Update
* Delete

User

* Create
* Read

If a User attempts to Update/Delete, the system will show:

```
"Akses ditolak: Hanya Admin yang dapat melakukan aksi ini."
```

---

# Application Modules

## Dashboard

Simple navigation portal to access all modules.

---

## Departments

Manage department data.

Features:

* Create
* Update
* Delete
* Search

---

## Employees

Manage employees and assign them to departments.

Features:

* Create
* Update
* Delete
* Search employee or department

---

## Spendings

Record spending for each employee.

Fields:

* Employee
* Date
* Value

---

## Spending Report

Displays spending data from **2020 to the latest year**.

Features:

* Filter by value range
* Export Excel
* Export PDF

---

# Database Query (Bare SQL)

All SQL queries required in the programming test are available in:

```
src/sql/query.sql
```

Queries included:

* Create tables
* Insert dummy data
* Select all tables
* Join employees, departments, and spendings
* Sort spending by value
* Spending report queries

---

# Project Structure

```
src
 ├ app
 │  ├ dashboard
 │  ├ departments
 │  ├ employees
 │  ├ spendings
 │  └ report
 │
 ├ components
 │
 └ sql
    └ query.sql
```

---

# Notes

All database operations use **Bare SQL Query** as required by the programming test instructions.

---
