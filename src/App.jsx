import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom"; // 1. Yeh import lazmi check karein
import ScrollToTop from "./Components/ScrollToTop/index.jsx";
import Header from "./Components/Header/index.jsx"; 
import Footer from "./Components/Footer/index.jsx"; 
import Home from "./pages/Home/index.jsx"; 
import SignIn from "./pages/SignIn/index.jsx";
import SignUpPage from "./pages/SignUp/index.jsx";
import AdminDashboard from "./pages/Admin/index.jsx";
import Teacher from "./pages/Teacher/index.jsx"; 

function App() {
  const location = useLocation();

  const hideLayout = location.pathname.includes('/admin') || location.pathname.includes('/teacher');

  return (
    <>
      <ScrollToTop /> 
      {!hideLayout && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/teacher" element={<Teacher />} />
        <Route path="/dashboard" element={<Navigate to="/teacher" replace />} />
      </Routes>

      {!hideLayout && <Footer />} 
    </>
  );
}

export default App;