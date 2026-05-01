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
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h1>My Tasks</h1>
                <p style={{ color: 'var(--text-muted)' }}>Tasks assigned to you.</p>
            </div>

            <div className="card table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Project</th>
                            <th>Due Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map(task => (
                            <tr key={task.id}>
                                <td>
                                    <div style={{ fontWeight: 600 }}>{task.title}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{task.description}</div>
                                </td>
                                <td>{task.project?.name}</td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                                        <Calendar size={14} /> {task.dueDate || 'No date'}
                                    </div>
                                </td>
                                <td>{getStatusBadge(task.status, task.dueDate)}</td>
                                <td>
                                    <select 
                                        className="form-input" 
                                        style={{ padding: '0.25rem', width: 'auto' }}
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
                {tasks.length === 0 && <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No tasks found.</p>}
            </div>
        </div>
    );
};

export default Tasks;
