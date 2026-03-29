# Little Steps

Little Steps is a full-stack caregiving platform with a React frontend and an Express/MongoDB backend. It includes user authentication with OTP-based signup and password reset flows, plus caregiver listing and detail views.

## Project Structure

```text
little-steps/
├── readme.md
├── backend/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   ├── server.js
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── mailConfig.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── careGiverController.js
│   │   ├── middelware/
│   │   │   └── authMiddelware.js
│   │   ├── models/
│   │   │   ├── authModel.js
│   │   │   └── careGiverModel.js
│   │   ├── routes/
│   │   │   ├── authRoute.js
│   │   │   └── careGiverRoute.js
│   │   └── services/
│   │       └── emailService.js
│   └── node_modules/
└── frontend/
    ├── .env
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    ├── public/
    │   └── vite.svg
    ├── src/
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   ├── main.jsx
    │   ├── assets/
    │   │   └── react.svg
    │   ├── config/
    │   │   └── api.js
    │   ├── LandingPage/
    │   │   ├── LandingPage.jsx
    │   │   └── LandingPage.css
    │   ├── Login/
    │   │   ├── Login.jsx
    │   │   └── Login.css
    │   ├── Signup/
    │   │   ├── Signup.jsx
    │   │   └── Signup.css
    │   ├── OTP/
    │   │   ├── OTP.jsx
    │   │   └── OTP.css
    │   ├── Dashboard/
    │   │   ├── Dashboard.jsx
    │   │   └── Dashboard.css
    │   ├── CaregiverProfile/
    │   │   ├── CaregiverProfile.jsx
    │   │   └── CaregiverProfile.css
    │   ├── CaregiverDetail/
    │   │   ├── CaregiverDetail.jsx
    │   │   └── CaregiverDetail.css
    │   └── BookingSuccess/
    │       ├── BookingSuccess.jsx
    │       └── BookingSuccess.css
    ├──.gitignore 
```

## Features

- User signup with email OTP verification
- User login with JWT token generation
- Forgot-password flow with OTP verification
- Caregiver listing and caregiver detail pages
- Add, fetch, and delete caregiver records through the backend API

## Tech Stack

### Frontend

- React 19
- React Router
- Vite

### Backend

- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication
- Nodemailer for OTP emails
- bcrypt for password hashing

## Frontend Routes

- `/` - Landing page
- `/login` - Login screen
- `/signup` - Signup screen
- `/otp` - OTP verification screen
- `/dashboard` - Main dashboard
- `/caregiver-profile` - Caregiver profile form/page
- `/caregiver/:id` - Caregiver details
- `/booking-success` - Booking confirmation screen

## Backend API

Base URL: `http://localhost:5000`


## Environment Variables

### Backend

Create `backend/.env` with:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GMAIL_USER=your_gmail_address
GMAIL_PASSWORD=your_gmail_app_password
```

### Frontend

Create `frontend/.env` with:

```env
VITE_API=http://localhost:5000
```

## Installation

Because `node_modules` is already present in this project, dependencies may already be installed. If needed, reinstall them with:

```bash
cd backend
npm install
```

```bash
cd frontend
npm install
```

## Running the App

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend:

```bash
cd frontend
npm run dev
```

The frontend will start on Vite's local development server, and it will call the backend using `VITE_API`.

## Available Scripts

### Backend

- `npm start` - Run `server.js`
- `npm run dev` - Run `src/server.js`

### Frontend

- `npm run dev` - Start Vite dev server
- `npm run build` - Create production build
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Notes

- OTP emails are sent through Gmail using Nodemailer.
- The backend stores pending OTP verification data in memory until verification is complete.
- The repository currently contains generated folders such as `node_modules` and `frontend/dist`.
