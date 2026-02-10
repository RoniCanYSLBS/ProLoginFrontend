---

### **ProLoginBackend README.md**

```markdown
# ProLogin Backend

ProLogin Backend is a Node.js server providing REST API for user management and authentication. It uses MongoDB for data storage and SendGrid for email verification.

## Features

- User registration and login API
- Email verification
- JWT-based session management
- Password hashing (bcrypt)
- REST API with Express.js
- MongoDB database

## Technologies

- Node.js
- Express.js
- MongoDB & Mongoose
- JWT (JSON Web Token)
- Bcrypt
- SendGrid API
- dotenv

## Installation

1. Clone the repository:

```bash
git clone https://github.com/RoniCanYSLBS/ProLoginBackend.git 

Navigate to the project folder: cd ProLoginBackend
Install dependencies: npm install
Create a .env file and add the following variables:
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/prologin
JWT_SECRET=your_super_secret_jwt_key
SENDGRID_API_KEY=your_sendgrid_api_key
FROM_EMAIL=no-reply@prologin.com
FRONTEND_URL=http://localhost:3000

API Endpoint’leri
POST /api/auth/register – Kullanıcı kaydı
POST /api/auth/login – Kullanıcı girişi
GET /api/auth/verify-email?token=... – E-posta doğrulama