// adminSection/pages/EventsManagement.jsx
import React, { useState } from 'react';
import './EventsManagement.css';

const EventsManagement = () => {
    const [events, setEvents] = useState([
        { id: 1, title: 'ABSU Engineering Week 2026', date: '2026-07-15', venue: 'Faculty Complex', status: 'Upcoming' },
        { id: 2, title: 'Computer Engineering Seminar', date: '2026-06-05', venue: 'Lab 2', status: 'Upcoming' },
        { id: 3, title: 'Industry Workshop', date: '2026-05-20', venue: 'Power Lab', status: 'Ongoing' },
    ]);

    return (
        <div className="admin-page">
            <div className="admin-page__header">
                <div>
                    <h2>📅 Events</h2>
                    <p>Manage faculty and departmental events</p>
                </div>
                <button className="btn btn-primary">➕ New Event</button>
            </div>

            <div className="admin-page__table">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Event Title</th>
                            <th>Date</th>
                            <th>Venue</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map(event => (
                            <tr key={event.id}>
                                <td><strong>{event.title}</strong></td>
                                <td>{event.date}</td>
                                <td>{event.venue}</td>
                                <td>
                                    <span className={`badge ${event.status === 'Upcoming' ? 'badge-success' : 'badge-warning'}`}>
                                        {event.status}
                                    </span>
                                </td>
                                <td>
                                    <button className="btn btn-sm btn-secondary">✏️</button>
                                    <button className="btn btn-sm btn-danger">🗑️</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EventsManagement;