import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, Clock, Search, Minus, Plus, ShoppingBag, Check } from 'lucide-react';
import { shops } from '../data';
import './ShopPage.css';

const ShopPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const shop = shops.find(s => s.id === parseInt(id));
    const [cart, setCart] = useState({});

    if (!shop) return <div>Shop not found</div>;

    const [serviceType, setServiceType] = useState('pickup');
    const handleBack = () => navigate('/customer');

    const updateQuantity = (itemId, delta) => {
        setCart(prev => {
            const newQty = (prev[itemId] || 0) + delta;
            if (newQty <= 0) {
                const { [itemId]: removed, ...rest } = prev;
                return rest;
            }
            return { ...prev, [itemId]: newQty };
        });
    };

    const getItemQty = (itemId) => cart[itemId] || 0;

    const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
    const totalPrice = Object.entries(cart).reduce((total, [itemId, qty]) => {
        const item = shop.menu.find(i => i.id === parseInt(itemId));
        return total + (item ? item.price * qty : 0);
    }, 0);

    const handlePlaceOrder = () => {
        // Simulate API call processing
        setCart({});
        navigate('/order-success');
    };

    return (
        <div className="shop-page">

            {/* Header */}
            <header className="shop-header-nav">
                <button onClick={handleBack} className="back-btn">
                    <ArrowLeft size={24} color="#1f2937" />
                </button>
                <div className="header-actions">
                    <button className="icon-btn-s"><Search size={20} /></button>
                </div>
            </header>

            {/* Hero Info */}
            <div className="shop-hero-info container">
                <h1 className="shop-title-large">{shop.name}</h1>
                <div className="shop-meta-row">
                    <div className="rating-badge">
                        <Star size={14} fill="white" stroke="none" /> <span>{shop.rating}</span>
                    </div>
                    <span className="dot-sep">•</span>
                    <span>{shop.distance}</span>
                    <span className="dot-sep">•</span>
                    <span className="location-text">{shop.location}</span>
                </div>
                <div className="shop-status-row">
                    <span className="open-badge">Open Now</span>
                    <span className="time-text">09:00 AM - 09:00 PM</span>
                </div>
            </div>

            {/* Service Selection Cards */}
            <div className="service-selection-container container">
                <h2 className="section-heading">Choose Service Type</h2>
                <div className="service-cards">
                    <button
                        className={`service-card ${serviceType === 'pickup' ? 'active' : ''}`}
                        onClick={() => setServiceType('pickup')}
                    >
                        <div className="sc-icon-box">
                            <MapPin size={24} />
                        </div>
                        <div className="sc-info">
                            <div className="sc-header">
                                <span className="sc-title">Pickup & Delivery</span>
                                <span className="sc-badge">Free</span>
                            </div>
                            <p className="sc-desc">We collect and deliver to your doorstep</p>
                        </div>
                        <div className="sc-radio">
                            <div className={`radio-outer ${serviceType === 'pickup' ? 'selected' : ''}`}>
                                {serviceType === 'pickup' && <div className="radio-inner"></div>}
                            </div>
                        </div>
                    </button>

                    <button
                        className={`service-card ${serviceType === 'self' ? 'active' : ''}`}
                        onClick={() => setServiceType('self')}
                    >
                        <div className="sc-icon-box">
                            <ShoppingBag size={24} />
                        </div>
                        <div className="sc-info">
                            <div className="sc-header">
                                <span className="sc-title">Self Service</span>
                            </div>
                            <p className="sc-desc">Drop off and pickup yourself</p>
                        </div>
                        <div className="sc-radio">
                            <div className={`radio-outer ${serviceType === 'self' ? 'selected' : ''}`}>
                                {serviceType === 'self' && <div className="radio-inner"></div>}
                            </div>
                        </div>
                    </button>
                </div>
            </div>

            {/* Menu List */}
            <div className="menu-list container">
                {shop.menu && shop.menu.length > 0 ? (
                    shop.menu.map(item => (
                        <div key={item.id} className="menu-item">
                            <div className="item-info">
                                <h3 className="item-name">{item.name}</h3>
                                <p className="item-category">{item.category}</p>
                                <span className="item-price">₹{item.price} <span className="item-unit">/ {item.unit}</span></span>
                            </div>
                            <div className="item-action">
                                {getItemQty(item.id) > 0 ? (
                                    <div className="qty-control">
                                        <button onClick={() => updateQuantity(item.id, -1)}><Minus size={16} /></button>
                                        <span>{getItemQty(item.id)}</span>
                                        <button onClick={() => updateQuantity(item.id, 1)}><Plus size={16} /></button>
                                    </div>
                                ) : (
                                    <button className="add-btn" onClick={() => updateQuantity(item.id, 1)}>
                                        ADD
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="no-menu">Menu items not available.</p>
                )}
            </div>

            {/* Bottom Cart Bar */}
            {totalItems > 0 && (
                <div className="bottom-cart-bar">
                    <div className="cart-summary">
                        <span className="cart-count">{totalItems} ITEMS</span>
                        <span className="cart-total">₹{totalItems > 0 ? totalPrice + 5 : 0} <span className="fee-note">(incl. fees)</span></span>
                    </div>
                    <button className="place-order-btn" onClick={handlePlaceOrder}>
                        Place Order <ShoppingBag size={18} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default ShopPage;
