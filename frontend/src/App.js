import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import jwtDecode from "jwt-decode"; // Import the new package
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [user, setUser] = useState(null);

  // This hook checks for a token in localStorage when the app first loads
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decodedUser = jwtDecode(token);

        // Check if the token is expired
        if (decodedUser.exp * 1000 > Date.now()) {
          setUser(decodedUser.user);
        } else {
          // Token is expired, remove it
          localStorage.removeItem('token');
        }
      } catch (err) {
        // Token is invalid, remove it
        localStorage.removeItem('token');
      }
    }
  }, []); // The empty dependency array means this runs only once on mount

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        {/* If user is logged in, show Home. Otherwise, redirect to login. */}
        <Route
          path="/"
          element={user ? <Home /> : <Navigate to="/login" />}
        />

        {/* If user is logged in, redirect from Login to Home */}
        <Route
          path="/login"
          element={user ? <Navigate to="/" /> : <Login setUser={setUser} />}
        />

        {/* If user is logged in, redirect from Register to Home */}
        <Route
          path="/register"
          element={user ? <Navigate to="/" /> : <Register setUser={setUser} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;