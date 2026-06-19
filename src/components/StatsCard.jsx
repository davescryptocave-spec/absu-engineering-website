// adminSection/components/StatsCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './StatsCard.css';

const StatsCard = ({ title, value, icon, color, bgColor, link }) => {
    return (
        <Link to={link} className="stats-card">
            <div className="stats-card__icon" style={{ background: bgColor, color: color }}>
                {icon}
            </div>
            <div className="stats-card__info">
                <h3 className="stats-card__value">{value}</h3>
                <p className="stats-card__title">{title}</p>
            </div>
            <div className="stats-card__arrow">→</div>
        </Link>
    );
};

export default StatsCard;