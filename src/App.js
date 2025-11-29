import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import CustomerRegister from './components/customers/CustomerRegister';
import CustomerDashboard from './components/customers/CustomerDashboard';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import Navbar from './components/Navbar';
import CustomerLogin from './components/customers/CustomerLogin'; // Import CustomerLogin
import Home from './components/home/Home';
import Footer from './components/footer/Footer';
const App = () => {
  return (
    <>
      <Navbar />
      
      <Routes>
      <Route path="/" element={<Home/>} />
        <Route path="/home" element={<Home/>} />
        <Route path="/customer/register" element={<CustomerRegister />} />
        <Route path="/customer/login" element={<CustomerLogin />} />  {/* Added CustomerLogin */}
        <Route path="/customer/dashboard" element={<CustomerDashboard />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
      <Footer/>
    </>
  );
};

export default App;

// const Homes=()=>{
//   return(
//     <div>
//       <Home/>
//     </div>
//   )
// };