// pages/AdminLogin.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

const AdminLogin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    // HARDCODED CREDENTIALS - Change these to your desired username and password
    const VALID_USERNAME = 'admin';
    const VALID_PASSWORD = 'admin123';

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Simulate API call delay
        setTimeout(() => {
            if (username === VALID_USERNAME && password === VALID_PASSWORD) {
                // Success - Navigate to admin panel
                navigate('/admin/dashboard');
            } else {
                setError('Invalid username or password. Please try again.');
            }
            setLoading(false);
        }, 500);
    };

    return (
        <div className="admin-login">
            {/* Background */}
            <div className="admin-login__bg">
                <div className="admin-login__bg-overlay"></div>
            </div>

            {/* Login Container */}
            <div className="admin-login__container">
                <div className="admin-login__card">
                    {/* Header */}
                    <div className="admin-login__header">
                        <div className="admin-login__logo">
                            <span className="admin-login__logo-icon">⚙️</span>
                        </div>
                        <h1 className="admin-login__title">ABSU Engineering</h1>
                        <p className="admin-login__subtitle">Admin Login</p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="admin-login__error">
                            <span className="admin-login__error-icon">⚠️</span>
                            {error}
                        </div>
                    )}

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="admin-login__form">
                        <div className="admin-login__form-group">
                            <label className="admin-login__label">Username</label>
                            <div className="admin-login__input-wrapper">
                                <span className="admin-login__input-icon">👤</span>
                                <input
                                    type="text"
                                    className="admin-login__input"
                                    placeholder="Enter username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="admin-login__form-group">
                            <label className="admin-login__label">Password</label>
                            <div className="admin-login__input-wrapper">
                                <span className="admin-login__input-icon">🔒</span>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className="admin-login__input"
                                    placeholder="Enter password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    className="admin-login__toggle-password"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? '🙈' : '👁️'}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="admin-login__btn"
                            disabled={loading}
                        >
                            {loading ? 'Logging in...' : 'Sign In'}
                        </button>
                    </form>

                    {/* Demo Credentials */}
                    <div className="admin-login__demo">
                        <p className="admin-login__demo-title">🔑 Demo Credentials</p>
                        <div className="admin-login__demo-grid">
                            <div className="admin-login__demo-info">
                                <span className="admin-login__demo-label">Username:</span>
                                <span className="admin-login__demo-value">admin</span>
                            </div>
                            <div className="admin-login__demo-info">
                                <span className="admin-login__demo-label">Password:</span>
                                <span className="admin-login__demo-value">admin123</span>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="admin-login__footer">
                        <p>Faculty of Engineering, Abia State University, Uturu</p>
                        <p className="admin-login__footer-copy">© {new Date().getFullYear()} ABSU Engineering</p>
                    </div>
                </div>

                {/* Return to Main Site */}
                <a href="/" className="admin-login__back">
                    ← Return to Faculty Website
                </a>
            </div>
        </div>
    );
};

export default AdminLogin;