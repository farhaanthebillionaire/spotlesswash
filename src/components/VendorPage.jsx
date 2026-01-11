import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Settings, LogOut, TrendingUp, Package, Clock, CheckCircle } from 'lucide-react';
import './VendorPage.css';

const VendorPage = () => {
    const [activeTab, setActiveTab] = useState('active');
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/');
    };

    // Mock Orders Data
    const mockOrders = [
        {
            id: "2841",
            status: "pending",
            items: "3 Items",
            distance: "1.2 km away",
            action: "Accept Order"
        },
        {
            id: "2842",
            status: "pending",
            items: "5 Items",
            distance: "0.5 km away",
            action: "Accept Order"
        },
        {
            id: "2839",
            status: "active",
            items: "2 Items",
            target: "Today, 6 PM",
            action: "Mark Done"
        },
        {
            id: "2838",
            status: "active",
            items: "1 Item",
            target: "Tomorrow, 10 AM",
            action: "Mark Done"
        },
        {
            id: "2840",
            status: "active",
            items: "Suit (Dry Clean)",
            target: "Today, 8 PM",
            action: "Mark Done"
        },
        {
            id: "2835",
            status: "completed",
            items: "10kg Wash & Fold",
            date: "Yest, 4 PM"
        },
        {
            id: "2830",
            status: "completed",
            items: "Blanket (Dry Clean)",
            date: "10 Oct"
        }
    ];

    const filteredOrders = mockOrders.filter(order => order.status === activeTab);

    return (
        <div className="vendor-page">
            {/* Header */}
            <header className="v-header">
                <div className="container v-header-types">
                    <div className="v-logo">
                        <span className="logo-icon">✨</span>
                        SparkleClean
                    </div>
                    <div className="v-actions">
                        <button className="icon-btn"><Settings size={20} /></button>
                        <button className="icon-btn" onClick={handleLogout}><LogOut size={20} /></button>
                    </div>
                </div>
            </header>

            {/* Dashboard Content */}
            <div className="container v-content">
                <h1 className="v-title">Vendor Dashboard</h1>

                {/* Earnings Card */}
                <div className="earnings-card">
                    <div className="earnings-info">
                        <span className="earnings-label">Total Earnings</span>
                        <span className="earnings-amount">₹ 14,250</span>
                    </div>
                    <div className="earnings-icon">
                        <TrendingUp size={24} color="white" />
                    </div>
                </div>

                {/* Order Stats Tabs */}
                <div className="stats-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'pending' ? 'active' : ''}`}
                        onClick={() => setActiveTab('pending')}
                    >
                        Pending ({mockOrders.filter(o => o.status === 'pending').length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'active' ? 'active' : ''}`}
                        onClick={() => setActiveTab('active')}
                    >
                        Active ({mockOrders.filter(o => o.status === 'active').length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'completed' ? 'active' : ''}`}
                        onClick={() => setActiveTab('completed')}
                    >
                        Done ({mockOrders.filter(o => o.status === 'completed').length})
                    </button>
                </div>

                {/* Orders List */}
                <div className="orders-list">
                    {filteredOrders.length > 0 ? (
                        filteredOrders.map((order) => (
                            <div key={order.id} className="order-item">
                                <div className="order-header">
                                    <span className="order-id">#ORD-{order.id}</span>
                                    <span className={`order-status ${order.status === 'pending' ? 'warning' : order.status === 'active' ? 'info' : 'success'}`}>
                                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)} {order.status === 'pending' ? 'Pickup' : ''}
                                    </span>
                                </div>
                                <div className="order-details">
                                    {order.status === 'pending' ? <Package size={16} /> : order.status === 'active' ? <Clock size={16} /> : <CheckCircle size={16} />}
                                    {order.items} • {order.distance || order.target || order.date}
                                </div>
                                {order.action && (
                                    <div className="order-actions">
                                        <button className="action-btn">{order.action}</button>
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <div className="empty-state">No orders in this category.</div>
                    )}
                </div>

                {/* Services Section */}
                <h2 className="section-title">My Services</h2>
                <div className="service-list-v">
                    <div className="service-item-v">
                        <div className="s-info">
                            <span className="s-name">Wash & Fold (KG)</span>
                            <span className="s-price">₹ 50 / kg</span>
                        </div>
                        <button className="edit-btn">Edit</button>
                    </div>
                    <div className="service-item-v">
                        <div className="s-info">
                            <span className="s-name">Dry Clean (Shirt)</span>
                            <span className="s-price">₹ 120 / pc</span>
                        </div>
                        <button className="edit-btn">Edit</button>
                    </div>
                    <button className="add-service-btn">+ Add New Service</button>
                </div>
            </div>
        </div>
    );
};

export default VendorPage;
