import React from 'react';
import './RoleCard.css';

const RoleCard = ({ role }) => {
    return (
        <div className="role-card">
            <h2 className="role-title">{role.title}</h2>
            <p className="role-description">{role.description}</p>
            <button
                className="role-button"
                style={{ background: role.gradient, boxShadow: role.shadow }}
            >
                {role.buttonText}
            </button>
        </div>
    );
};

export default RoleCard;
