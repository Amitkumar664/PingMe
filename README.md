# 💬 PingMe

PingMe is a real-time chat application built using the MERN stack and Socket.io. It allows users to register, login, and send messages securely with instant communication.

---

## 🚀 Features

* User Signup & Login (Authentication)
* Password hashing using bcrypt
* JWT-based authentication
* Protected routes
* Real-time messaging (Socket.io)
* MongoDB database integration

---

## 🛠️ Tech Stack

* **Frontend:** React (coming soon)
* **Backend:** Node.js, Express
* **Database:** MongoDB (Atlas)
* **Authentication:** JWT
* **Real-time:** Socket.io

---

## 📁 Project Structure

```id="tree-readme"
backend/
 ├── config/
 ├── models/
 ├── controllers/
 ├── routes/
 ├── middleware/
 ├── utils/
 ├── server.js
```

---

## ⚙️ Setup Instructions

### 1. Clone the project

```bash id="clone"
git clone https://github.com/your-username/PingMe.git
cd PingMe/backend
```

---

### 2. Install dependencies

```bash id="install"
npm install
```

---

### 3. Create `.env` file

```env id="env-readme"
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

### 4. Run server

```bash id="run-readme"
npm run dev
```

---

## 🔐 API Endpoints

### Auth

* `POST /api/auth/signup` → Register user
* `POST /api/auth/login` → Login user

### Protected

* `GET /api/protected` → Test JWT authentication

---

## 🧪 Testing

Use Thunder Client or Postman to test APIs.

---

## 📌 Status

Backend authentication and basic chat system completed.
Frontend and real-time features in progress.

---

## 👨‍💻 Author

Amit
