import React from 'react';
import { features } from '../data';
import './Features.css';

const Features = () => {
    return (
        <section className="features-section">
            <div className="container">
                <h2 className="features-title">Why Choose Spotless Wash?</h2>
                <div className="features-grid">
                    {features.map((feature) => (
                        <div key={feature.id} className="feature-item">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-name">{feature.title}</h3>
                            <p className="feature-desc">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
