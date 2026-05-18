# Design and Implementation of an Online Disaster Report Management System

Student: **Oduwole Olabanji Hassan**  
Developer/Friend: **Bada Muiz Chika**  
Department: **Computer Science**  
Matric Number: **220303010008**

A full-stack disaster reporting platform with role-based access for public users, administrators, and response officers.

## Features

- Delayed loading screen
- Project explanation/introduction page before the app
- Responsive professional UI
- User, Admin, and Response Officer roles
- Registration and login
- Report disaster incidents with category, severity, address, city, state, latitude and longitude
- Interactive map preview using Leaflet
- Admin dashboard with report statistics
- Admin report verification and assignment to response officers
- Response officer dashboard for assigned reports
- Status tracking: Pending, Verified, In Progress, Resolved, Rejected
- Emergency contacts page
- Profile/settings page
- MongoDB database

## Tech Stack

Frontend: React, Vite, Tailwind CSS, Axios, React Router, Leaflet  
Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs

## How to Run Locally

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

Edit `.env` and add your MongoDB Atlas connection string.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on `http://localhost:5173`  
Backend runs on `http://localhost:5000`

## Demo Accounts After Seeding

Admin:
- Email: `admin@disaster.com`
- Password: `admin123`

Response Officer:
- Email: `officer@disaster.com`
- Password: `officer123`

User:
- Email: `user@disaster.com`
- Password: `user123`

## Deployment

### Backend on Render
1. Push this project to GitHub.
2. Create a new Web Service on Render.
3. Root directory: `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables from `backend/.env.example`.

### Frontend on Vercel
1. Import the same GitHub repository into Vercel.
2. Root directory: `frontend`
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add `VITE_API_URL=https://your-render-backend-url.onrender.com/api`

## Future Upgrade
Image upload can be added later using Cloudinary or Firebase Storage without changing the whole structure.
