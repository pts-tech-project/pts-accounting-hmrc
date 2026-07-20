# Restaurant Management System API

## Prerequisites

Install the following software:

- Node.js 22+
- MySQL 8+
- Git

---

# Clone the Repository

```bash
git clone <repository-url>
cd restaurant-management-api
```

---

# Create package.json

```bash
npm init -y
```

---

# Install Project Dependencies

```bash
npm install express
npm install mysql2
npm install dotenv
npm install express-validator
npm install winston
npm install bcrypt
npm install jsonwebtoken
npm install uuid
```

---

# Install Development Dependencies

```bash
npm install --save-dev nodemon
```

---

# Create .env

Create a file named `.env` in the project root.

```env
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_NAME=restaurant_db
DB_USER=root
DB_PASSWORD=your_password

JWT_ACCESS_SECRET=your-secret-key
JWT_ACCESS_EXPIRES_IN=15m

SUPER_ADMIN_NAME=System Administrator
SUPER_ADMIN_EMAIL=admin@restaurant.com
SUPER_ADMIN_PASSWORD=Admin@123
```

---

# Create Database

```sql
CREATE DATABASE restaurant_db;
```

---

# Run Database Migrations

```bash
npm run migrate
```

---

# Run Database Seeders

```bash
npm run seed
```

---

# Start Development Server

```bash
npm run dev
```

---

# edit package.json and add
```package
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js",
  "migrate": "node src/database/migrate.js",
  "seed": "node src/database/seed.js"
}
```
