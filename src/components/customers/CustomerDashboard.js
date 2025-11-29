import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import '../styles/CustomerDashboard.css';

const CustomerDashboard = () => {
  const [customer, setCustomer] = useState(null);
  const [amount, setAmount] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loggedInCustomer = JSON.parse(localStorage.getItem("customer"));
    if (loggedInCustomer) {
      setCustomer(loggedInCustomer);
    }
  }, []);

  const handleDeposit = () => {
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      alert("Enter a valid deposit amount");
      return;
    }
    setCustomer((prev) => ({ ...prev, balance: prev.balance + Number(amount) }));
    setAmount("");
  };

  const handleWithdraw = () => {
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      alert("Enter a valid withdrawal amount");
      return;
    }
    if (customer.balance < Number(amount)) {
      alert("Insufficient balance");
      return;
    }
    setCustomer((prev) => ({ ...prev, balance: prev.balance - Number(amount) }));
    setAmount("");
  };

  const handleLogout = () => {
    localStorage.removeItem("customer"); // Clear customer data
    navigate("/customer/login"); // Redirect to login page
  };

  if (!customer) {
    return <h2>Loading customer data...</h2>;
  }

  return (
    <div className="customer-dashboard-container">
      <h1>Welcome, {customer.name}!</h1>
      <p>Email: {customer.email}</p>
      <p>Phone: {customer.phoneNumber}</p>
      <p>Account Type: {customer.accountType}</p>
      <p>Balance: ${customer.balance}</p>
      <p>AccountNumber: {customer.accountNumber}</p>

      <h3>Deposit / Withdraw</h3>
      <input type="number" placeholder="Enter amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <button onClick={handleDeposit}>Deposit</button>
      <button onClick={handleWithdraw}>Withdraw</button>

      <br />
      <button className="logout-button" onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default CustomerDashboard;
