# Study Tracker MERN App

![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Last Commit](https://img.shields.io/github/last-commit/Sabirrh/Study-Tracker-MERN-App)

A full-stack productivity app to help you track study goals, log time, and visualize your progress. Built with the MERN stack (MongoDB, Express, React, Node.js).

---

## ✨ Features
- User authentication (JWT)
- Set daily study goals
- Log study time
- Track streaks and completed hours
- Profile management with image upload
- Responsive dashboard with charts
- Protected/private routes

---

## 📸 Screenshots

![Dashboard Screenshot](client/public/assests/dashboard.png)
![Login Screenshot](client/public/assests/login.png)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas or local MongoDB

### Installation

```bash
# Clone the repo
git clone https://github.com/Sabirrh/Study-Tracker-MERN-App.git
cd Study-Tracker-MERN-App

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Environment Variables
Create a `.env` file in `server/` with:
```
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
```

### Running the App
```bash
# Start server
cd server
npm start

# Start client (in another terminal)
cd client
npm start
```

---

## 🛠️ Tech Stack
- **Frontend:** React, CSS Modules
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT, bcrypt

---

## 📚 API Endpoints

### Auth
- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Login and get JWT

### User
- `GET /api/user/profile` — Get user profile (protected)
- `PUT /api/user/profile/image` — Update profile image (protected)

### Goals
- `POST /api/goal` — Set a new goal
- `GET /api/goal/:userId` — Get user goals

### Timer
- `POST /api/timer/log` — Log study time
- `GET /api/timer/logs/:userId` — Get all time logs for user

#### Example: Register
```http
POST /api/auth/register
{
  "fullname": { "firstname": "John", "lastname": "Doe" },
  "email": "john@example.com",
  "password": "password123"
}
```

#### Example: Log Time
```http
POST /api/timer/log
{
  "userId": "...",
  "duration": 2,
  "date": "2025-08-14"
}
```

---

## 📂 Folder Structure
```
client/      # React frontend
server/      # Express backend
```

---

## 🤝 Contributing
Pull requests are welcome! For major changes, please open an issue first.

---

## 📄 License
MIT
