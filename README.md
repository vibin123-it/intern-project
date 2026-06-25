# Full-Stack React + Vite + Node.js + MongoDB

This repository contains a React frontend in `client/` and a Node.js backend in `server/`.

## Project structure

```
intern/
│
├── client/          (React Frontend)
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/          (Node.js Backend)
│   ├── models/
│   │   └── Contact.js
│   ├── routes/
│   │   └── contactRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Setup

### Frontend

```bash
cd client
npm install
npm run dev
```

### Backend

```bash
cd server
npm install
cp .env.example .env
# update .env with your MongoDB connection string
npm run dev
```

## Backend routes

- `POST /api/contact`
  - Accepts `{ name, email, message }`
  - Saves a contact record to MongoDB

## Notes

- Use MongoDB Atlas or local MongoDB for `MONGO_URI`
- Frontend can call `http://localhost:5000/api/contact`
