import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './LandingPage/LandingPage'
import Login from './Login/Login'
import Signup from './Signup/Signup'
import OTP from './OTP/OTP'
import Dashboard from './Dashboard/Dashboard'
import CaregiverProfile from './CaregiverProfile/CaregiverProfile'
import CaregiverDetail from './CaregiverDetail/CaregiverDetail'
import BookingSuccess from './BookingSuccess/BookingSuccess'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/otp" element={<OTP />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/caregiver-profile" element={<CaregiverProfile />} />
        <Route path="/caregiver/:id" element={<CaregiverDetail />} />
        <Route path="/booking-success" element={<BookingSuccess />} />
      </Routes>
    </Router>
  )
}

export default App
