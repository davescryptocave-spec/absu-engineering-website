// adminSection/components/QuickActions.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './QuickActions.css';

const QuickActions = () => {
    const actions = [
        { icon: '📝', label: 'New Note', link: '/admin/notes', color: '#003366' },
        { icon: '📅', label: 'New Event', link: '/admin/events', color: '#4A90D9' },
        { icon: '⏰', label: 'Add Schedule', link: '/admin/schedules', color: '#28A745' },
        { icon: '👥', label: 'Add User', link: '/admin/users', color: '#6F42C1' },
    ];

    return (
        <div className="quick-actions">
            <h3 className="quick-actions__title">⚡ Quick Actions</h3>
            <div className="quick-actions__grid">
                {actions.map((action, idx) => (
                    <Link to={action.link} key={idx} className="quick-actions__card">
                        <div className="quick-actions__icon" style={{ background: action.color }}>
                            {action.icon}
                        </div>
                        <span className="quick-actions__label">{action.label}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default QuickActions;