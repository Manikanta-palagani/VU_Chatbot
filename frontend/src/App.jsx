import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ChatWidget from "./components/ChatWidget";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Counsellors from "./pages/Counsellors";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyOTP from "./pages/VerifyOTP";
import Profile from "./pages/Profile";
import Applications from "./pages/Applications";
import Transportation from "./pages/Transportation";
import Admissions from "./pages/Admissions";
import Scholarships from "./pages/Scholarships";
import ChatPage from "./pages/ChatPage";
import MentalHealth from "./pages/MentalHealth";
import AcademicInfo from "./pages/AcademicInfo";

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? children : <Navigate to="/login" />;
};

export default function App() {
  const location = useLocation();
  const isChatPage = location.pathname === "/chat";
  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc" }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/counsellors" element={<Counsellors />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/scholarships" element={<Scholarships />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/mental-health" element={<MentalHealth />} />
        <Route path="/academic" element={<AcademicInfo />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/applications" element={<ProtectedRoute><Applications /></ProtectedRoute>} />
        <Route path="/transportation" element={<ProtectedRoute><Transportation /></ProtectedRoute>} />
      </Routes>
      {!isChatPage && <ChatWidget />}
    </div>
  );
}