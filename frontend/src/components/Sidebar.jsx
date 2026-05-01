import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, FolderKanban, CheckSquare, LogOut, Layout } from 'lucide-react';

const Sidebar = () => {
    const { user, logout } = useAuth();

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <Layout size={32} />
                <span>Taskify</span>
            </div>
            
            <nav className="nav-links">
                <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>
                <NavLink to="/projects" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <FolderKanban size={20} />
                    <span>Projects</span>
                </NavLink>
                <NavLink to="/tasks" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <CheckSquare size={20} />
                    <span>My Tasks</span>
                </NavLink>
            </nav>

            <div style={{ marginTop: 'auto' }}>
                <div style={{ padding: '1rem', borderTop: '1px solid var(--border)', marginBottom: '1rem' }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{user?.username}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user?.role}</p>
                </div>
                <button onClick={logout} className="nav-link" style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer' }}>
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
