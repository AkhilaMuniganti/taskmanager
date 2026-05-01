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
        <div className="dashboard-wrapper">
            <header style={{ 
                marginBottom: '3rem', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '1.5rem',
                background: 'rgba(255, 255, 255, 0.02)',
                borderRadius: '1.25rem',
                border: '1px solid var(--border)'
            }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.025em' }}>Welcome back, {user?.username}</h1>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Track your team's progress and upcoming deadlines.</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)' }}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Status: Operational</div>
                </div>
            </header>

            <div className="stat-grid">
                {statItems.map((item, index) => (
                    <div key={index} className="card stat-card">
                        <div style={{ 
                            background: `rgba(${item.color === 'var(--primary)' ? '245, 158, 11' : item.color === 'var(--success)' ? '16, 185, 129' : item.color === 'var(--warning)' ? '245, 158, 11' : '239, 68, 68'}, 0.1)`, 
                            width: '48px', 
                            height: '48px', 
                            borderRadius: '12px', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            color: item.color,
                            marginBottom: '1rem'
                        }}>
                            {item.icon}
                        </div>
                        <span className="stat-value">{item.value}</span>
                        <span className="stat-label">{item.label}</span>
                    </div>
                ))}
            </div>

            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Recent Activity</h3>
                    <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>View All</button>
                </div>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Task Title</th>
                                <th>Project</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {latestTasks.map(task => (
                                <tr key={task.id}>
                                    <td style={{ fontWeight: 600 }}>{task.title}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                                            {task.project?.name}
                                        </div>
                                    </td>
                                    <td><span className={`badge badge-${task.status.toLowerCase()}`}>{task.status.replace('_', ' ')}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {latestTasks.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                            <ClipboardList size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                            <p>No recent tasks found. Get started by creating one!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
