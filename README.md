# 🎓 Students Backend — NestJS + PostgreSQL

REST API for the Students Table app.  
Built with NestJS, TypeORM, and PostgreSQL.

---

## 📁 Project Structure

```
students-backend/
├── src/
│   ├── students/
│   │   ├── dto/
│   │   │   ├── create-student.dto.ts   ← Validates POST body
│   │   │   └── update-student.dto.ts   ← Validates PUT body
│   │   ├── student.entity.ts           ← PostgreSQL table definition
│   │   ├── students.controller.ts      ← REST routes (GET/POST/PUT/DELETE)
│   │   ├── students.service.ts         ← Database logic (CRUD)
│   │   └── students.module.ts          ← NestJS module
│   ├── app.module.ts                   ← Root module + DB connection
│   └── main.ts                         ← App entry point + CORS
├── .env                                ← Your DB credentials (never commit)
├── .env.example                        ← Template for .env
├── nest-cli.json
├── tsconfig.json
└── package.json
```

---

## 🔌 API Endpoints

| Method | URL | Description |
|---|---|---|
| `GET` | `/api/students` | Get all students |
| `GET` | `/api/students?search=john` | Search by name or email |
| `GET` | `/api/students/:id` | Get one student |
| `POST` | `/api/students` | Create new student |
| `PUT` | `/api/students/:id` | Update student |
| `DELETE` | `/api/students/:id` | Delete student |

### Request Body (POST / PUT)
```json
{
  "name": "Jane Smith",
  "email": "jane@school.edu",
  "age": 21
}
```

### Example Responses
```json
// GET /api/students
[
  {
    "id": "uuid-here",
    "name": "Jane Smith",
    "email": "jane@school.edu",
    "age": 21,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]

// DELETE /api/students/:id
{ "message": "Student \"Jane Smith\" deleted successfully." }
```

---

## 🚀 Local Setup (Step-by-Step)

### Step 1 — Install PostgreSQL

**Windows:** Download from https://www.postgresql.org/download/windows/  
**Mac:** `brew install postgresql@15 && brew services start postgresql@15`

### Step 2 — Create the database

Open pgAdmin or run in terminal:
```sql
CREATE DATABASE students_db;
```

### Step 3 — Configure environment
```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` with your PostgreSQL credentials:
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_actual_password
DB_NAME=students_db
PORT=3001
```

### Step 4 — Install dependencies
```bash
npm install
```

### Step 5 — Start the server
```bash
npm run start:dev
```

You should see:
```
🚀 Server running at http://localhost:3001/api
📋 Students API  →  http://localhost:3001/api/students
```

> TypeORM will **automatically create** the `students` table on first run.  
> No manual SQL migrations needed!

### Step 6 — Test the API

```bash
# Get all students
curl http://localhost:3001/api/students

# Create a student
curl -X POST http://localhost:3001/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Smith","email":"jane@school.edu","age":21}'

# Update a student
curl -X PUT http://localhost:3001/api/students/YOUR_ID \
  -H "Content-Type: application/json" \
  -d '{"age":22}'

# Delete a student
curl -X DELETE http://localhost:3001/api/students/YOUR_ID
```

---

## 🌐 Deploy Backend to Railway (Free)

Railway is the easiest way to host NestJS + PostgreSQL for free.

### Step 1 — Push backend to GitHub
```bash
cd students-backend
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/students-backend.git
git push -u origin main
```

### Step 2 — Deploy on Railway
1. Go to https://railway.app and sign in with GitHub
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select `students-backend`
4. Click **"Add Service"** → **"Database"** → **"PostgreSQL"**
5. Click on your app service → **"Variables"** tab
6. Add these variables (Railway auto-fills DB ones if you link them):
   ```
   DB_HOST=${{Postgres.PGHOST}}
   DB_PORT=${{Postgres.PGPORT}}
   DB_USERNAME=${{Postgres.PGUSER}}
   DB_PASSWORD=${{Postgres.PGPASSWORD}}
   DB_NAME=${{Postgres.PGDATABASE}}
   PORT=3001
   ```
7. Deploy → ✅ Your API is live at `https://your-app.railway.app`

### Step 3 — Update frontend .env
In `students-table-v3/.env`:
```
REACT_APP_API_URL=https://your-app.railway.app
```
Then redeploy the frontend on Vercel/Netlify.

---

## 🛠 Tech Stack

- **NestJS** — Node.js framework (controllers, services, modules)
- **TypeORM** — ORM for PostgreSQL
- **PostgreSQL** — Relational database
- **class-validator** — Request body validation
- **@nestjs/config** — Environment variable management
