import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, ShoppingBag, DollarSign, TrendingUp, Store, LogOut, Check, X, Eye, AlertCircle } from 'lucide-react';
import './AdminPage.css';

import { vendors } from '../data';

const AdminPage = () => {
    const [activeTab, setActiveTab] = useState('approved');
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/');
    };

    const filteredVendors = vendors.filter(vendor => vendor.status === activeTab);

    return (
        <div className="admin-page">
            {/* Header */}
            <header className="a-header">
                <div className="container a-header-content">
                    <div className="a-header-left">
                        <div className="a-logo-box"></div>
                        <div className="a-header-text">
                            <h1 className="a-page-title">Admin Dashboard</h1>
                            <p className="a-page-subtitle">Platform Management</p>
                        </div>
                    </div>

                    <button onClick={handleLogout} className="a-logout-btn">
                        <LogOut size={20} />
                    </button>
                </div>
            </header>

            <div className="container a-content">
                {/* Stats Cards */}
                <div className="stats-row">
                    <div className="stat-card">
                        <div className="stat-text">
                            <span className="stat-label">Total Vendors</span>
                            <span className="stat-value">7</span>
                            <span className="stat-sub">4 approved</span>
                        </div>
                        <div className="stat-icon-box purple">
                            <Store size={24} />
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-text">
                            <span className="stat-label">Total Orders</span>
                            <span className="stat-value">2</span>
                            <span className="stat-sub">2 completed</span>
                        </div>
                        <div className="stat-icon-box blue">
                            <ShoppingBag size={24} />
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-text">
                            <span className="stat-label">Platform Revenue</span>
                            <span className="stat-value">₹40</span>
                            <span className="stat-sub">From completed orders</span>
                        </div>
                        <div className="stat-icon-box green">
                            <DollarSign size={24} />
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-text">
                            <span className="stat-label">Commission Rate</span>
                            <span className="stat-value">15%</span>
                            <span className="stat-sub">+ ₹5 platform fee</span>
                        </div>
                        <div className="stat-icon-box orange">
                            <TrendingUp size={24} />
                        </div>
                    </div>
                </div>

                {/* Revenue Breakdown */}
                <div className="section-container">
                    <h2 className="section-title">Revenue Breakdown</h2>
                    <div className="revenue-grid">
                        <div className="rev-card purple-bg">
                            <div className="rev-label">Hidden Commission</div>
                            <div className="rev-amount">₹30</div>
                            <div className="rev-desc">15% on vendor services (not visible to users)</div>
                        </div>
                        <div className="rev-card blue-bg">
                            <div className="rev-label">Platform Fees</div>
                            <div className="rev-amount">₹10</div>
                            <div className="rev-desc">₹5 per order (visible to customers)</div>
                        </div>
                        <div className="rev-card green-bg">
                            <div className="rev-label">Total Platform Revenue</div>
                            <div className="rev-amount">₹40</div>
                            <div className="rev-desc">Commission + Fees</div>
                        </div>
                    </div>
                </div>

                {/* Vendor Management */}
                <div className="section-container">
                    <h2 className="section-title">Vendor Management</h2>
                    <div className="tabs-container">
                        <button
                            className={`tab ${activeTab === 'approved' ? 'active' : ''}`}
                            onClick={() => setActiveTab('approved')}
                        >
                            Approved ({vendors.filter(v => v.status === 'approved').length})
                        </button>
                        <button
                            className={`tab ${activeTab === 'pending' ? 'active' : ''}`}
                            onClick={() => setActiveTab('pending')}
                        >
                            Pending ({vendors.filter(v => v.status === 'pending').length})
                        </button>
                    </div>

                    <div className="vendor-list-refined">
                        {filteredVendors.length > 0 ? (
                            filteredVendors.map(vendor => (
                                <div key={vendor.id} className="vendor-row">
                                    <div className="v-row-left">
                                        <img src={vendor.image} alt="" className="v-row-img" />
                                        <div className="v-row-info">
                                            <h3 className="v-row-name">{vendor.name}</h3>
                                            <p className="v-row-loc">{vendor.location}</p>
                                            <div className="v-row-meta">
                                                <span className="v-rating">{vendor.status === 'approved' ? '⭐' : '🆕'} {vendor.rating}</span>
                                                <span className="v-meta-sep">•</span>
                                                <span>{vendor.services}</span>
                                                <span className="v-meta-sep">•</span>
                                                <span className="v-badge">{vendor.type}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="v-row-actions">
                                        {vendor.status === 'approved' ? (
                                            <>
                                                <button className="btn-outline">View Details</button>
                                                <button className="btn-text-danger">Suspend</button>
                                            </>
                                        ) : (
                                            <>
                                                <button className="btn-icon-green" title="Approve"><Check size={18} /></button>
                                                <button className="btn-icon-red" title="Reject"><X size={18} /></button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="empty-state">No {activeTab} vendors found.</div>
                        )}
                    </div>
                </div>

                {/* Recent Orders */}
                <div className="section-container">
                    <h2 className="section-title">Recent Orders</h2>
                    <div className="recent-orders-list">
                        <div className="recent-order-row">
                            <div className="ro-info">
                                <div className="ro-header">Order #ORD1704567890123</div>
                                <div className="ro-sub">SparkleClean Laundry — Rahul Kumar</div>
                                <div className="ro-financials">
                                    <span>Customer Paid: ₹120</span>
                                    <span>Vendor Gets: ₹100</span>
                                    <span className="platform-tag">Platform: ₹20</span>
                                </div>
                            </div>
                            <div className="ro-status">
                                <span className="status-badge success">completed</span>
                            </div>
                        </div>
                        <div className="recent-order-row">
                            <div className="ro-info">
                                <div className="ro-header">Order #ORD1704567123456</div>
                                <div className="ro-sub">FreshWash Express — Priya Singh</div>
                                <div className="ro-financials">
                                    <span>Customer Paid: ₹160</span>
                                    <span>Vendor Gets: ₹140</span>
                                    <span className="platform-tag">Platform: ₹20</span>
                                </div>
                            </div>
                            <div className="ro-status">
                                <span className="status-badge success">completed</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
