
import React, { useState, useEffect } from "react";
// API base URL for future-proofing
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
import Login from "./Login";
import StudentAdmissionApp from "./StudentAdmissionApp";
import "./style.css";


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  // Listen for token changes (e.g., in other tabs)
  useEffect(() => {
    const handleStorage = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <>
      {isLoggedIn ? (
        <StudentAdmissionApp onLogout={handleLogout} />
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </>
  );
}

export default App;
