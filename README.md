# 🏬 Store Rating System — Full Stack Coding Challenge (Roxiler Systems)

A **role-based full-stack web application** that allows users to rate stores, administrators to manage users and stores, and store owners to view ratings for their own stores.

This project was developed as part of the **Roxiler Systems Full Stack Intern Coding Challenge**, focusing on **backend correctness, role-based access control, data integrity, and stable frontend rendering**.

---

## 🚀 Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* Axios
* React Context API

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs

### Database

* MySQL (mysql2)
* Foreign Key Constraints Enabled

---

## 👥 User Roles

The system supports **three roles**, each with specific permissions:

1. **System Administrator**
2. **Normal User**
3. **Store Owner**

A **single login system** is used for all roles, and access is controlled using **JWT + role-based authorization**.

---

## 📁 Project Structure

```
roxiler-store-rating-system/
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   │   └── db.js
│   ├── server.js
│   ├── package.json
│   ├── .env            
│   └── .env.example    
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── .env            
│   └── .env.example    
├── README.md
└── .gitignore
```

---

## 🔐 Environment Variables Setup

### Backend Environment Variables

Create a `.env` file inside the **backend** folder:



A sample file is provided for reference:

#### `backend/.env.example` ✅

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_db_password
DB_NAME=roxiler_store_rating

JWT_SECRET=your_jwt_secret
```

---

### Frontend Environment Variables

Create a `.env` file inside the **frontend** folder:

Sample reference file:

#### `frontend/.env.example` ✅

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 🔐 Authentication Flow

* Users log in using **email + password**
* Passwords are hashed using **bcrypt**
* A JWT token is issued upon successful login
* Token is stored in `localStorage`
* All protected routes verify token and user role
* Frontend routes are protected using role-based checks

---

## 🧑‍💼 System Administrator Features

### Dashboard

* Total number of users
* Total number of stores
* Total number of submitted ratings

### User Management

* Add **Admin / User / Store Owner**
* View all users with:

  * Name
  * Email
  * Address
  * Role
* Filter users by:

  * Name
  * Email
  * Role
* Sort users by name (ASC/DESC)
* View detailed user information

  * If the user is a **Store Owner**, their store rating is displayed

### Store Management

* Add new stores
* Assign stores to Store Owners
* View all stores with:

  * Name
  * Email
  * Address
  * Average Rating (defensively rendered)

### Other

* Secure logout

---

## 👤 Normal User Features

* Register (Signup)
* Login
* View all registered stores
* Search stores by name or address
* View:

  * Overall store rating
  * User’s own submitted rating
* Submit a rating (1–5)
* Update previously submitted rating
* Logout

---

## 🏪 Store Owner Features

* Login
* View dashboard with:

  * Average rating of their store
  * List of users who submitted ratings
* Logout

> **Note:**
> A Store Owner must have a store assigned by an Admin.
> If no store is assigned or no ratings exist, the dashboard shows an informational message instead of crashing.

---

## 🗄️ Database Schema

### Users Table

```sql
id (PK)
name
email (unique)
address
password (bcrypt hash)
role (ADMIN | USER | STORE_OWNER)
```

### Stores Table

```sql
id (PK)
name
email (unique)
address
owner_id (FK → users.id)
```

### Ratings Table

```sql
id (PK)
user_id (FK → users.id)
store_id (FK → stores.id)
rating (1–5)
```

✔ Foreign key constraints ensure **data integrity**

---

## ⚙️ API Endpoints

### Authentication

* `POST /api/auth/register`
* `POST /api/auth/login`

### Admin

* `POST /api/admin/add-user`
* `POST /api/admin/add-store`
* `GET /api/admin/dashboard`
* `GET /api/admin/users`
* `GET /api/admin/stores`

### User

* `GET /api/user/stores`
* `POST /api/user/rate`
* `PUT /api/user/rate`

### Store Owner

* `GET /api/store-owner/dashboard`

---

## 🧠 Key Design Decisions

* **API-first approach:** All APIs were built and tested using Postman before frontend integration.
* **Role-based routing:** JWT + role validation ensures secure access control.
* **Defensive rendering:** Numeric fields such as average ratings are safely handled to prevent runtime crashes.
* **Admin-controlled system:** Admin manages users and stores to maintain consistency.
* **Graceful empty states:** Valid edge cases (e.g., no store or no ratings) are handled cleanly.

---

## ▶️ Running the Project Locally

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

---

## 🧪 Testing

* APIs tested using **Postman**
* Role-based workflows verified
* Edge cases handled without UI crashes

---

