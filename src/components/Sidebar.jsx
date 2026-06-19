// adminSection/components/Sidebar.jsx
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ onLogout }) => {
    const [collapsed, setCollapsed] = useState(false);

    const menuItems = [
        { path: '/admin', icon: '📊', label: 'Dashboard' },
        { path: '/admin/notes', icon: '📝', label: 'Notes & Announcements' },
        { path: '/admin/events', icon: '📅', label: 'Events' },
        { path: '/admin/schedules', icon: '⏰', label: 'Schedules' },
        { path: '/admin/users', icon: '👥', label: 'Users' },
        { path: '/admin/departments', icon: '🏛️', label: 'Departments' },
        { path: '/admin/approvals', icon: '⏳', label: 'Pending Approvals' },
    ];

    return (
        <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
            {/* Logo */}
            <div className="sidebar__logo">
                <div className="sidebar__logo-icon">⚙️</div>
                {!collapsed && (
                    <div className="sidebar__logo-text">
                        <span className="sidebar__logo-main">ABSU</span>
                        <span className="sidebar__logo-sub">Engineering Admin</span>
                    </div>
                )}
            </div>

            {/* Toggle */}
            <button
                className="sidebar__toggle"
                onClick={() => setCollapsed(!collapsed)}
            >
                {collapsed ? '→' : '←'}
            </button>

            {/* Navigation */}
            <nav className="sidebar__nav">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
                        }
                        end={item.path === '/admin'}
                    >
                        <span className="sidebar__link-icon">{item.icon}</span>
                        {!collapsed && <span className="sidebar__link-label">{item.label}</span>}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div className="sidebar__footer">
                <div className="sidebar__user">
                    <div className="sidebar__user-avatar">👨‍💼</div>
                    {!collapsed && (
                        <div className="sidebar__user-info">
                            <span className="sidebar__user-name">Admin</span>
                            <span className="sidebar__user-role">Administrator</span>
                        </div>
                    )}
                </div>
                <button className="sidebar__logout" onClick={onLogout}>
                    {!collapsed ? '🚪 Logout' : '🚪'}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;