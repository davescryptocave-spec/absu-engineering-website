// adminSection/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import StatsCard from './components/StatsCard';
import RecentActivity from './components/RecentActivity';
import QuickActions from './components/QuickActions';
import NotesManagement from './pages/NotesManagement';
import EventsManagement from './pages/EventsManagement';
import SchedulesManagement from './pages/SchedulesManagement';
import UsersManagement from './pages/UsersManagement';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [adminName, setAdminName] = useState('Admin');
    const [currentTime, setCurrentTime] = useState(new Date());
    const [stats, setStats] = useState({
        notes: 24,
        events: 12,
        schedules: 6,
        users: 8,
        departments: 7,
        pendingApprovals: 3
    });

    const navigate = useNavigate();

    // Update time every minute
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000);
        return () => clearInterval(timer);
    }, []);

    // Get admin name from localStorage
    useEffect(() => {
        const admin = localStorage.getItem('absu_admin_name');
        if (admin) {
            setAdminName(admin);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('absu_admin');
        localStorage.removeItem('absu_admin_name');
        navigate('/admin/login');
    };

    const formatDate = (date) => {
        return date.toLocaleDateString('en-NG', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-NG', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="admin-dashboard">
            <Sidebar onLogout={handleLogout} />

            <div className="admin-dashboard__main">
                {/* Header */}
                <header className="admin-dashboard__header">
                    <div className="admin-dashboard__header-left">
                        <h1 className="admin-dashboard__title">Dashboard</h1>
                        <p className="admin-dashboard__subtitle">
                            Welcome back, {adminName}! 👋
                        </p>
                    </div>
                    <div className="admin-dashboard__header-right">
                        <div className="admin-dashboard__datetime">
                            <span className="admin-dashboard__date">{formatDate(currentTime)}</span>
                            <span className="admin-dashboard__time">{formatTime(currentTime)}</span>
                        </div>
                        <div className="admin-dashboard__notifications">
                            <button className="admin-dashboard__notif-btn">
                                🔔
                                <span className="admin-dashboard__notif-badge">3</span>
                            </button>
                        </div>
                        <button
                            className="admin-dashboard__logout-btn"
                            onClick={handleLogout}
                        >
                            🚪 Logout
                        </button>
                    </div>
                </header>

                {/* Main Content */}
                <main className="admin-dashboard__content">
                    <Routes>
                        <Route path="/" element={
                            <>
                                {/* Stats Grid */}
                                <section className="admin-dashboard__stats">
                                    <StatsCard
                                        title="Notes & Announcements"
                                        value={stats.notes}
                                        icon="📝"
                                        color="#003366"
                                        bgColor="rgba(0, 51, 102, 0.08)"
                                        link="/admin/notes"
                                    />
                                    <StatsCard
                                        title="Upcoming Events"
                                        value={stats.events}
                                        icon="📅"
                                        color="#4A90D9"
                                        bgColor="rgba(74, 144, 217, 0.08)"
                                        link="/admin/events"
                                    />
                                    <StatsCard
                                        title="Schedules"
                                        value={stats.schedules}
                                        icon="⏰"
                                        color="#28A745"
                                        bgColor="rgba(40, 167, 69, 0.08)"
                                        link="/admin/schedules"
                                    />
                                    <StatsCard
                                        title="Users"
                                        value={stats.users}
                                        icon="👥"
                                        color="#6F42C1"
                                        bgColor="rgba(111, 66, 193, 0.08)"
                                        link="/admin/users"
                                    />
                                    <StatsCard
                                        title="Departments"
                                        value={stats.departments}
                                        icon="🏛️"
                                        color="#FF6B35"
                                        bgColor="rgba(255, 107, 53, 0.08)"
                                        link="/admin/departments"
                                    />
                                    <StatsCard
                                        title="Pending Approvals"
                                        value={stats.pendingApprovals}
                                        icon="⏳"
                                        color="#FFC107"
                                        bgColor="rgba(255, 193, 7, 0.08)"
                                        link="/admin/approvals"
                                    />
                                </section>

                                {/* Quick Actions */}
                                <QuickActions />

                                {/* Recent Activity */}
                                <RecentActivity />

                                {/* Quick Stats Footer */}
                                <section className="admin-dashboard__footer-stats">
                                    <div className="admin-dashboard__footer-card">
                                        <h4>📊 System Overview</h4>
                                        <div className="admin-dashboard__footer-grid">
                                            <div className="admin-dashboard__footer-item">
                                                <span>Total Content Items</span>
                                                <strong>42</strong>
                                            </div>
                                            <div className="admin-dashboard__footer-item">
                                                <span>Published Today</span>
                                                <strong>5</strong>
                                            </div>
                                            <div className="admin-dashboard__footer-item">
                                                <span>Active Users</span>
                                                <strong>6</strong>
                                            </div>
                                            <div className="admin-dashboard__footer-item">
                                                <span>Last Login</span>
                                                <strong>{formatTime(currentTime)}</strong>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </>
                        } />
                        <Route path="notes" element={<NotesManagement />} />
                        <Route path="events" element={<EventsManagement />} />
                        <Route path="schedules" element={<SchedulesManagement />} />
                        <Route path="users" element={<UsersManagement />} />
                        <Route path="departments" element={<div className="admin-page"><h2>Departments Management</h2><p>Coming soon...</p></div>} />
                        <Route path="approvals" element={<div className="admin-page"><h2>Pending Approvals</h2><p>Coming soon...</p></div>} />
                    </Routes>
                </main>

                {/* Footer */}
                <footer className="admin-dashboard__footer">
                    <p>
                        &copy; {new Date().getFullYear()} ABSU Engineering - Faculty Admin Panel
                    </p>
                    <p>
                        Abia State University, Uturu
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default AdminDashboard;