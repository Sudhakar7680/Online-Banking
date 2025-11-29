import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/AdminLogin.css';

const AdminLogin = () => {
  const [admin, setAdmin] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault(); // Prevent form refresh

    try {
      const response = await axios.post('http://localhost:8080/api/admin/login', admin);

      if (response.data === 'Admin login successful.') {
        alert("Admin logged in successfully");

        // Store login status in localStorage
        localStorage.setItem('adminLoggedIn', 'true');

        // Navigate to the Admin Dashboard
        navigate('/admin/dashboard');
      } else {
        alert("Login failed! Invalid username or password.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed! Please try again.");
    }
  };

  return (
    <div className='adminlogin'>
      <div className="admin-login-wrapper">
        <div className="admin-login-container">
          <h2>Admin Login</h2>
          <form onSubmit={handleLogin}> {/* Form submit event handled */}
            <input
              type="text"
              className="admin-login-input"
              placeholder="Username"
              value={admin.username}
              onChange={(e) => setAdmin({ ...admin, username: e.target.value })}
              required
            />
            <input
              type="password"
              className="admin-login-input"
              placeholder="Password"
              value={admin.password}
              onChange={(e) => setAdmin({ ...admin, password: e.target.value })}
              required
            />
            <button type="submit" className="admin-login-button">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
