import React, { useState } from 'react';
import axios from 'axios';
import '../styles/CustomerRegister.css';

const CustomerRegister = () => {
  const [customer, setCustomer] = useState({
    name: '',
    userName: '', // Added userName field
    password: '', // Added password field
    phoneNumber: '',
    email: '',
    accountType: '',
    balance: 0,
    address: ''
  });

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/customers/register', customer);
      alert("Customer registered successfully!");
      setCustomer({
        name: '',
        userName: '',
        password: '',
        phoneNumber: '',
        email: '',
        accountType: '',
        balance: 0,
        address: ''
      });
    } catch (error) {
      if (error.response && error.response.status === 400) {
        alert(error.response.data); // Show error message from backend if user already exists
        setCustomer({  // Clear input fields after showing alert
          name: '',
          userName: '',
          password: '',
          phoneNumber: '',
          email: '',
          accountType: '',
          balance: 0,
          address: ''
        });
      } else {
        console.error("Error registering customer", error);
        alert("Error registering customer. Please try again.");
      }
    }
  };

  return (
    <div className='customerregister'>
      <h2>Customer Register</h2>
    <form onSubmit={handleSubmit} className="form-container">
      <input type="text" name="name" placeholder="Name" value={customer.name} onChange={handleChange} required />
      <input type="text" name="userName" placeholder="Username" value={customer.userName} onChange={handleChange} required />

      <input type="password" name="password" placeholder="Password" value={customer.password} onChange={handleChange} required />
      <input type="text" name="phoneNumber" placeholder="Phone Number" value={customer.phoneNumber} onChange={handleChange} required />
      <input type="email" name="email" placeholder="Email" value={customer.email} onChange={handleChange} required />
      
      <select name="accountType" value={customer.accountType} onChange={handleChange} required>
        <option value="">Select Account Type</option>
        <option value="Saving">Saving</option>
        <option value="Current">Current</option>
      </select>
      
      <input type="number" name="balance" placeholder="Initial Balance" value={customer.balance} onChange={handleChange} required />
      <input type="text" name="address" placeholder="Address" value={customer.address} onChange={handleChange} required />
      
      <button type="submit">Register</button>
    </form><br></br>
    </div>
  );
};

export default CustomerRegister;
