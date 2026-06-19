// adminSection/pages/NotesManagement.jsx
import React, { useState } from 'react';
import './NotesManagement.css';

const NotesManagement = () => {
    const [notes, setNotes] = useState([
        { id: 1, title: 'SIWES Guidelines', department: 'Computer Engineering', date: '2026-04-20', status: 'Published' },
        { id: 2, title: 'Lab Schedule Update', department: 'Electrical Engineering', date: '2026-04-18', status: 'Draft' },
        { id: 3, title: 'Departmental Meeting', department: 'Mechanical Engineering', date: '2026-04-15', status: 'Published' },
    ]);

    const [showForm, setShowForm] = useState(false);

    return (
        <div className="admin-page">
            <div className="admin-page__header">
                <div>
                    <h2>📝 Notes & Announcements</h2>
                    <p>Manage faculty and departmental announcements</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                    {showForm ? '✕ Close' : '➕ New Note'}
                </button>
            </div>

            {showForm && (
                <div className="admin-page__form">
                    <div className="form-group">
                        <label>Title</label>
                        <input type="text" className="form-control" placeholder="Enter note title" />
                    </div>
                    <div className="form-group">
                        <label>Content</label>
                        <textarea className="form-control" rows="4" placeholder="Write your announcement..." />
                    </div>
                    <div className="form-group">
                        <label>Department</label>
                        <select className="form-control">
                            <option>All Departments</option>
                            <option>Computer Engineering</option>
                            <option>Electrical Engineering</option>
                            <option>Mechanical Engineering</option>
                        </select>
                    </div>
                    <div className="form-actions">
                        <button className="btn btn-primary">Publish</button>
                        <button className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                    </div>
                </div>
            )}

            <div className="admin-page__table">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Department</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {notes.map(note => (
                            <tr key={note.id}>
                                <td><strong>{note.title}</strong></td>
                                <td>{note.department}</td>
                                <td>{note.date}</td>
                                <td>
                                    <span className={`badge ${note.status === 'Published' ? 'badge-success' : 'badge-warning'}`}>
                                        {note.status}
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

export default NotesManagement;