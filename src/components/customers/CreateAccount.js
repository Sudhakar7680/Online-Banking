import React, { useState } from "react";
import axios from "axios";

const CreateAccount = ({ customer }) => {
  const [accountData, setAccountData] = useState({
    customerId: customer.id,
    accountType: "",
    balance: "",
    address: "",
  });

  const handleChange = (e) => {
    setAccountData({ ...accountData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8080/api/create-account", accountData);
    alert("Account Created Successfully!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={customer.name} disabled />
      <input value={customer.phone} disabled />
      <input value={customer.email} disabled />
      <select name="accountType" onChange={handleChange} required>
        <option value="">Select Account Type</option>
        <option value="Savings">Savings</option>
        <option value="Current">Current</option>
      </select>
      <input name="balance" placeholder="Deposit Amount" onChange={handleChange} required />
      <input name="address" placeholder="Address" onChange={handleChange} required />
      <button type="submit">Create Account</button>
    </form>
  );
};

export default CreateAccount;
