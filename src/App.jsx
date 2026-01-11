import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { roles } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import RoleCard from './components/RoleCard';
import Features from './components/Features';
import Footer from './components/Footer';
import CustomerPage from './components/CustomerPage';
import VendorPage from './components/VendorPage';
import AdminPage from './components/AdminPage';
import ShopPage from './components/ShopPage';
import OrderSuccessPage from './components/OrderSuccessPage';
import './index.css';
import './App.css';

// Landing Page Component to keep App clean
const LandingPage = () => {
  const navigate = useNavigate();

  const handleRoleClick = (roleTitle) => {
    if (roleTitle === "I'm a Customer") {
      navigate('/customer');
    } else if (roleTitle === "I'm a Vendor") {
      navigate('/vendor');
    } else if (roleTitle === "I'm an Admin") {
      navigate('/admin');
    }
  };

  return (
    <>
      <Header />
      <main>
        <Hero />

        <section className="roles-section">
          <div className="container">
            <div className="roles-grid">
              {roles.map((role) => (
                <div key={role.id} onClick={() => handleRoleClick(role.title)}>
                  <RoleCard role={role} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <Features />
      </main>
      <Footer />
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/customer" element={<CustomerPage />} />
          <Route path="/vendor" element={<VendorPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/shop/:id" element={<ShopPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
