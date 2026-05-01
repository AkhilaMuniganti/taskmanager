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
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Projects</h1>
                {user?.role === 'ROLE_ADMIN' && (
                    <button className="btn btn-primary" onClick={() => setShowProjectModal(true)}>
                        <Plus size={18} style={{ marginRight: '0.5rem' }} /> Create Project
                    </button>
                )}
            </div>

            <div className="stat-grid">
                {projects.map(project => (
                    <div key={project.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                            <Folder style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                            <h3>{project.name}</h3>
                            <p style={{ color: 'var(--text-muted)', margin: '0.5rem 0' }}>{project.description}</p>
                            <div style={{ marginTop: '1rem', fontSize: '0.875rem' }}>
                                Admin: {project.admin?.username}
                            </div>
                        </div>
                        {user?.role === 'ROLE_ADMIN' && (
                            <button 
                                className="btn btn-outline" 
                                style={{ marginTop: '1.5rem', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                onClick={() => { setSelectedProjectId(project.id); setShowTaskModal(true); }}
                            >
                                <UserPlus size={16} style={{ marginRight: '0.5rem' }} /> Add Task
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
