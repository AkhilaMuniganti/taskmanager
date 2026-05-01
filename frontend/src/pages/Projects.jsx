import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Folder, UserPlus } from 'lucide-react';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);
    const [showProjectModal, setShowProjectModal] = useState(false);
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [selectedProjectId, setSelectedProjectId] = useState(null);
    
    const [newProject, setNewProject] = useState({ name: '', description: '', memberIds: [] });
    const [newTask, setNewTask] = useState({ 
        title: '', 
        description: '', 
        status: 'PENDING', 
        dueDate: '', 
        assignedUserId: '', 
        projectId: '' 
    });

    const { user } = useAuth();

    useEffect(() => {
        fetchProjects();
        if (user?.role === 'ROLE_ADMIN') fetchUsers();
    }, []);

    const fetchProjects = async () => {
        const res = await api.get('/projects');
        setProjects(res.data);
    };

    const fetchUsers = async () => {
        try {
            const res = await api.get('/users');
            setUsers(res.data);
        } catch (err) {
            console.error("Failed to fetch users", err);
        }
    };

    const handleCreateProject = async (e) => {
        e.preventDefault();
        try {
            await api.post('/projects', newProject);
            setShowProjectModal(false);
            fetchProjects();
            alert("Project created successfully!");
        } catch (err) {
            console.error(err);
            alert("Failed to create project: " + (err.response?.data?.message || "Check your connection"));
        }
    };

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            await api.post('/tasks', { ...newTask, projectId: selectedProjectId });
            setShowTaskModal(false);
            setNewTask({ title: '', description: '', status: 'PENDING', dueDate: '', assignedUserId: '', projectId: '' });
            alert("Task created successfully!");
        } catch (err) {
            console.error(err);
            alert("Failed to create task.");
        }
    };

    return (
        <div className="projects-wrapper">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.025em' }}>Workspaces</h1>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>Manage your team projects and collaborations.</p>
                </div>
                {user?.role === 'ADMIN' && (
                    <button className="btn btn-primary" onClick={() => setShowProjectModal(true)}>
                        <Plus size={18} /> New Project
                    </button>
                )}
            </div>

            <div className="stat-grid">
                {projects.map(project => (
                    <div key={project.id} className="card project-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div style={{ flex: 1 }}>
                            <div style={{ 
                                background: 'rgba(245, 158, 11, 0.1)', 
                                width: '40px', 
                                height: '40px', 
                                borderRadius: '10px', 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center',
                                color: 'var(--primary)',
                                marginBottom: '1.5rem'
                            }}>
                                <Folder size={20} />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>{project.name}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                                {project.description || 'No description provided for this project.'}
                            </p>
                            
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem' }}>
                                    {project.admin?.username?.charAt(0).toUpperCase()}
                                </div>
                                <span>Lead: {project.admin?.username}</span>
                            </div>
                        </div>
                        
                        {user?.role === 'ADMIN' && (
                            <button 
                                className="btn btn-outline" 
                                style={{ marginTop: '2rem', width: '100%', fontSize: '0.85rem' }}
                                onClick={() => { setSelectedProjectId(project.id); setShowTaskModal(true); }}
                            >
                                <Plus size={16} /> Assign Task
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {/* Project Modal */}
            {showProjectModal && (
                <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div className="card" style={{ width: '400px' }}>
                        <h2>New Project</h2>
                        <form onSubmit={handleCreateProject} style={{ marginTop: '1.5rem' }}>
                            <div className="form-group">
                                <label>Project Name</label>
                                <input className="form-input" required onChange={e => setNewProject({...newProject, name: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea className="form-input" onChange={e => setNewProject({...newProject, description: e.target.value})} />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button type="button" className="btn btn-outline" onClick={() => setShowProjectModal(false)} style={{ flex: 1 }}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Task Modal */}
            {showTaskModal && (
                <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div className="card" style={{ width: '450px' }}>
                        <h2>Add Task to Project</h2>
                        <form onSubmit={handleCreateTask} style={{ marginTop: '1.5rem' }}>
                            <div className="form-group">
                                <label>Task Title</label>
                                <input className="form-input" required value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea className="form-input" value={newTask.description} onChange={e => setNewTask({...newTask, description: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label>Assign To</label>
                                <select className="form-input" required value={newTask.assignedUserId} onChange={e => setNewTask({...newTask, assignedUserId: e.target.value})}>
                                    <option value="">Select Member</option>
                                    {users.map(u => <option key={u.id} value={u.id}>{u.username} ({u.role})</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Due Date</label>
                                <input type="date" className="form-input" required value={newTask.dueDate} onChange={e => setNewTask({...newTask, dueDate: e.target.value})} />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button type="button" className="btn btn-outline" onClick={() => setShowTaskModal(false)} style={{ flex: 1 }}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Create Task</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Projects;
