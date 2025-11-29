import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const [customers, setCustomers] = useState([]);

  // Fetch customers when the component loads
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/customers/all'); // Adjust API endpoint if necessary
        setCustomers(response.data);
      } catch (error) {
        console.error('Error fetching customers:', error);
      }
    };

    fetchCustomers();
  }, []);

  // Toggle customer status (Active <-> Deactivated)
  const toggleStatus = async (customerId) => {
    try {
      await axios.put(`http://localhost:8080/api/admin/toggle-status/${customerId}`);
      setCustomers(customers.map(customer =>
        customer.id === customerId
          ? { ...customer, status: customer.status === 'ACTIVE' ? 'DEACTIVATED' : 'ACTIVE' }
          : customer
      ));
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <h2>Customer Details</h2>
      <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Account Type</th>
            <th>Balance</th>
            <th>Account Number</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer, index) => (
            <tr key={index}>
              <td>{customer.id}</td>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.phoneNumber}</td>
              <td>{customer.accountType}</td>
              <td>${customer.balance}</td>
              <td>{customer.accountNumber}</td>
              <td className={customer.status === 'ACTIVE' ? 'active' : 'deactivated'}>
                {customer.status}
              </td>
              <td>
                <button 
                  onClick={() => toggleStatus(customer.id)} 
                  className={customer.status === 'ACTIVE' ? 'deactivate-btn' : 'activate-btn'}
                >
                  {customer.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
