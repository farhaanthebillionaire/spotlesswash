import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-content">
                <h1 className="hero-title">
                    Compare. Choose. <br />
                    <span className="highlight">Wash Smart.</span>
                </h1>
                <p className="hero-subtitle">
                    Your City. Your Laundry. Your Choice.
                </p>
            </div>
        </section>
    );
};

export default Hero;
