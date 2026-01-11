import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Home, ArrowRight } from 'lucide-react';
import './OrderSuccessPage.css';

const OrderSuccessPage = () => {
    const navigate = useNavigate();
    const [countdown, setCountdown] = useState(10);
    // Generate Order ID once and keep it constant
    const [orderId] = useState(() => Math.floor(100000 + Math.random() * 900000));

    useEffect(() => {
        // Countdown timer
        const timer = setInterval(() => {
            setCountdown((prev) => prev - 1);
        }, 1000);

        // Auto-navigate after 10 seconds
        const redirectTimeout = setTimeout(() => {
            navigate('/customer');
        }, 10000);

        return () => {
            clearInterval(timer);
            clearTimeout(redirectTimeout);
        };
    }, [navigate]);

    return (
        <div className="order-success-page">
            <div className="success-container">
                <div className="success-animation">
                    <div className="circle-ripple"></div>
                    <div className="success-circle">
                        <Check className="check-icon" size={64} strokeWidth={3} />
                    </div>
                </div>

                <h1 className="success-title">Order Confirmed!</h1>
                <p className="success-message">
                    Your laundry request has been successfully placed.
                    <br />
                    A valet will be assigned shortly.
                </p>

                <div className="order-details-card">
                    <div className="detail-row">
                        <span>Estimated Pickup</span>
                        <span className="detail-value">Today, 2:00 PM</span>
                    </div>
                    <div className="detail-row">
                        <span>Order ID</span>
                        <span className="detail-value">#ORD-{orderId}</span>
                    </div>
                </div>

                <div className="redirect-info">
                    <p>Redirecting to home in {countdown}s...</p>
                </div>

                <button className="home-btn" onClick={() => navigate('/customer')}>
                    Go Home Now <Home size={18} />
                </button>
            </div>
        </div>
    );
};

export default OrderSuccessPage;
