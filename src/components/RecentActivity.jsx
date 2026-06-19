// adminSection/components/RecentActivity.jsx
import React from 'react';
import './RecentActivity.css';

const RecentActivity = () => {
    const activities = [
        {
            id: 1,
            action: '📝 New note posted by HOD - Computer Engineering',
            time: '2 hours ago',
            user: 'Dr. B.C. Onwuachu'
        },
        {
            id: 2,
            action: '📅 Event created: ABSU Engineering Week 2026',
            time: '5 hours ago',
            user: 'Dr. E.N. Nwosu'
        },
        {
            id: 3,
            action: '⏰ Schedule updated: 2026/2027 Academic Calendar',
            time: '1 day ago',
            user: 'Prof. A.B. Okafor'
        },
        {
            id: 4,
            action: '👥 New user added: Dr. P.O. Eze',
            time: '2 days ago',
            user: 'Admin'
        },
        {
            id: 5,
            action: '✅ NUC Accreditation documents submitted for review',
            time: '3 days ago',
            user: 'Dr. M.U. Nwachukwu'
        }
    ];

    return (
        <div className="recent-activity">
            <div className="recent-activity__header">
                <h3>🔄 Recent Activity</h3>
                <button className="recent-activity__view-all">View All →</button>
            </div>
            <div className="recent-activity__list">
                {activities.map((activity) => (
                    <div key={activity.id} className="recent-activity__item">
                        <div className="recent-activity__content">
                            <span className="recent-activity__action">{activity.action}</span>
                            <span className="recent-activity__user">by {activity.user}</span>
                        </div>
                        <span className="recent-activity__time">{activity.time}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentActivity;