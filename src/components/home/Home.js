import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "../styles/Home.css";
import bankingonline from '../../assets/bankingonline.jpg';
import securelogin from '../../assets/securelogin.jpg';
import instant from '../../assets/instant.jpg';
import customersupport from '../../assets/customersupport.jpg';
import openbank from '../../assets/openbank.jpg';
const Home = () => {
  const navigate = useNavigate(); // Initialize navigation

  return (
    // <div className="homeonine">
    <div className="home-container">
      {/* Hero Section */}
      <header className="hero">
        <h1 className="welcome">Welcome to OnlineBank</h1>
        <p>Bank smarter with OnlineBank – Safe, Reliable, and Convenient.</p>
        <button className="btn-primary" onClick={() => navigate("/customer/register")}>
          Open an Account
        </button>
      </header>

      {/* About Section */}
      <section className="about">
        <h2>About Our Online Banking System</h2>
        <p>
          SecureBank provides a seamless and secure banking experience. With our advanced digital banking solutions, you can manage your finances anytime, anywhere.
        </p>
        <img src={bankingonline} alt="Online Banking" />
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>🌟 Our Key Features</h2>
        <div className="feature-list">
        <div className="feature-card">
            <img src={securelogin} alt="Secure Login" />
            <h3>🔐 Secure Login</h3>
            <p>Multi-layered authentication for enhanced security.</p>
          </div>
          <div className="feature-card">
            <img src={instant} alt="Instant Transfer" />
            <h3>⚡ Instant Fund Transfers</h3>
            <p>Send money instantly with real-time processing.</p>
          </div>
          <div className="feature-card">
            <img src={openbank} alt="Account Management" />
            <h3>📊 Account Management</h3>
            <p>Check balances, track transactions, and manage accounts.</p>
          </div>
          <div className="feature-card">
            <img src={customersupport} alt="Customer Support" />
            <h3>📞 24/7 Customer Support</h3>
            <p>Reach out to our team anytime for assistance.</p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <h2>📌 Why Choose OnlineBank?</h2>
        <ul>
          <li>✔️ Safe and Secure Transactions</li>
          <li>✔️ User-Friendly Mobile and Web Banking</li>
          <li>✔️ Real-Time Notifications</li>
          <li>✔️ Zero Hidden Charges</li>
        </ul>
      </section>
    </div>
    // </div>
  );
};

export default Home;
