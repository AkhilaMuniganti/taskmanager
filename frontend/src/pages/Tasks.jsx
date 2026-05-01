import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Calendar, User, Tag } from 'lucide-react';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        const res = await api.get('/tasks/my');
        setTasks(res.data);
    };

    const updateStatus = async (taskId, newStatus) => {
        try {
            await api.patch(`/tasks/${taskId}/status`, { status: newStatus });
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    const getStatusBadge = (status, dueDate) => {
        const isOverdue = dueDate && new Date(dueDate) < new Date() && status !== 'COMPLETED';
        if (isOverdue) return <span className="badge badge-overdue">Overdue</span>;
        return <span className={`badge badge-${status.toLowerCase()}`}>{status}</span>;
    };

    return (
        <div className="tasks-wrapper">
            <header style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.025em' }}>My Tasks</h1>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Organize and update your assigned responsibilities.</p>
            </header>

            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Task Detail</th>
                                <th>Project</th>
                                <th>Timeline</th>
                                <th>Current Status</th>
                                <th style={{ textAlign: 'right' }}>Update</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.map(task => (
                                <tr key={task.id}>
                                    <td>
                                        <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{task.title}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{task.description}</div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                                            {task.project?.name}
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                            <Calendar size={14} /> {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No deadline'}
                                        </div>
                                    </td>
                                    <td>{getStatusBadge(task.status, task.dueDate)}</td>
                                    <td style={{ textAlign: 'right' }}>
                                        <select 
                                            className="form-input" 
                                            style={{ padding: '0.4rem', width: 'auto', fontSize: '0.85rem', background: 'rgba(0,0,0,0.2)' }}
                                            value={task.status}
                                            onChange={(e) => updateStatus(task.id, e.target.value)}
                                        >
                                            <option value="PENDING">Pending</option>
                                            <option value="IN_PROGRESS">In Progress</option>
                                            <option value="COMPLETED">Completed</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {tasks.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                            <Tag size={48} style={{ opacity: 0.1, marginBottom: '1.5rem' }} />
                            <p>You have no tasks assigned yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Tasks;
