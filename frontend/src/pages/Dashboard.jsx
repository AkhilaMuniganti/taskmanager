import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { ClipboardList, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

const Dashboard = () => {
    const [data, setData] = useState({ 
        stats: { totalTasks: 0, completedTasks: 0, pendingTasks: 0, overdueTasks: 0 }, 
        latestTasks: [] 
    });
    const { user } = useAuth();

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const res = await api.get('/dashboard/stats');
                setData(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchDashboardData();
    }, []);

    const { stats, latestTasks } = data;

    const statItems = [
        { label: 'Total Tasks', value: stats.totalTasks, icon: <ClipboardList />, color: 'var(--primary)' },
        { label: 'Completed', value: stats.completedTasks, icon: <CheckCircle2 />, color: 'var(--success)' },
        { label: 'Pending', value: stats.pendingTasks, icon: <Clock />, color: 'var(--warning)' },
        { label: 'Overdue', value: stats.overdueTasks, icon: <AlertCircle />, color: 'var(--danger)' },
    ];

    return (
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h1>Welcome, {user?.username}!</h1>
                <p style={{ color: 'var(--text-muted)' }}>Here's what's happening with your projects.</p>
            </div>

            <div className="stat-grid">
                {statItems.map((item, index) => (
                    <div key={index} className="card stat-card">
                        <div style={{ color: item.color, marginBottom: '0.5rem' }}>{item.icon}</div>
                        <span className="stat-value">{item.value}</span>
                        <span className="stat-label">{item.label}</span>
                    </div>
                ))}
            </div>

            <div className="card">
                <h3>Latest Tasks</h3>
                <div className="table-container" style={{ marginTop: '1rem' }}>
                    <table>
                        <tbody>
                            {latestTasks.map(task => (
                                <tr key={task.id}>
                                    <td>{task.title}</td>
                                    <td>{task.project?.name}</td>
                                    <td><span className={`badge badge-${task.status.toLowerCase()}`}>{task.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {latestTasks.length === 0 && <p style={{ color: 'var(--text-muted)', padding: '1rem' }}>No recent activity.</p>}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
