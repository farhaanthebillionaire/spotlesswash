import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, MapPin, Star, ShoppingBag, User, LogOut, Info } from 'lucide-react';
import { shops } from '../data';
import './CustomerPage.css';

const CustomerPage = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/');
    };

    return (
        <div className="customer-page">
            {/* Header */}
            <header className="c-header">
                <div className="container c-header-content">
                    <div className="c-logo">
                        <span className="logo-icon">🧼</span>
                        Spotless Wash
                    </div>
                    <div className="c-actions">
                        <button className="icon-btn"><ShoppingBag size={20} /></button>
                        <button className="icon-btn"><User size={20} /></button>
                        <button className="icon-btn" onClick={handleLogout}><LogOut size={20} /></button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="c-hero">
                <div className="container">
                    <div className="location-badge">
                        <MapPin size={14} />
                        <span>Bhubaneswar, Odisha</span>
                    </div>
                    <h1 className="c-hero-title">Compare. Choose. <br /> Wash Smart.</h1>
                    <p className="c-hero-subtitle">Your City. Your Laundry. Your Choice. ✨</p>

                    <div className="search-box">
                        <div className="search-input-wrapper">
                            <Search className="search-icon" size={20} />
                            <input type="text" placeholder="Search laundry services..." />
                        </div>
                        <button className="filter-btn">
                            <Filter size={20} />
                        </button>
                    </div>

                    <div className="sort-btn-container">
                        <button className="sort-btn">
                            <MapPin size={14} /> Sorted by Distance
                        </button>
                    </div>

                    {/* Transparency Banner */}
                    <div className="info-banner">
                        <Info size={18} className="info-icon" />
                        <p>
                            <strong>Transparent Pricing:</strong> All prices include service charges.
                            Only a small platform fee of ₹5 is added at checkout. No hidden costs!
                        </p>
                    </div>
                </div>
            </section>

            {/* Service List */}
            <section className="service-list">
                <div className="container">
                    <h2 className="section-title">Available Laundries Near You ({shops.length} vendors found)</h2>

                    <div className="shops-container">
                        {shops.map((shop) => (
                            <div key={shop.id} className="shop-card">
                                <div className="shop-image-container">
                                    <img src={shop.image} alt={shop.name} className="shop-image" />
                                    <div className="shop-badges">
                                        {shop.badges.map((badge, index) => (
                                            <span key={index} className="badge">{badge}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className="shop-details">
                                    <div className="shop-header">
                                        <h3 className="shop-name">{shop.name}</h3>
                                        <div className="rating-pill">
                                            <Star size={12} fill="currentColor" />
                                            <span>{shop.rating}</span>
                                        </div>
                                    </div>

                                    <div className="shop-meta">
                                        <div className="meta-item">
                                            <MapPin size={14} />
                                            <span>{shop.distance} • {shop.location}</span>
                                        </div>
                                    </div>

                                    <div className="shop-footer">
                                        <span className="price-text">Starting from ₹{shop.priceStart} per piece</span>
                                        <button className="view-btn" onClick={() => navigate(`/shop/${shop.id}`)}>View Prices & Order</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CustomerPage;
