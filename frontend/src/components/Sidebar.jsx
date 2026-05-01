import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, FolderKanban, CheckSquare, LogOut, Layout } from 'lucide-react';

const Sidebar = () => {
    const { user, logout } = useAuth();

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <Layout size={32} strokeWidth={2.5} />
                <span>ETHARA</span>
            </div>
            
            <nav className="nav-links">
                <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <LayoutDashboard size={20} />
                    <span>Overview</span>
                </NavLink>
                <NavLink to="/projects" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <FolderKanban size={20} />
                    <span>Projects</span>
                </NavLink>
                <NavLink to="/tasks" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                    <CheckSquare size={20} />
                    <span>Tasks</span>
                </NavLink>
            </nav>

            <div style={{ marginTop: 'auto' }}>
                <div style={{ 
                    padding: '1.25rem', 
                    background: 'rgba(255, 255, 255, 0.03)', 
                    borderRadius: '1rem',
                    border: '1px solid var(--border)',
                    marginBottom: '1.5rem' 
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ 
                            width: '40px', 
                            height: '40px', 
                            borderRadius: '10px', 
                            background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            color: '#000'
                        }}>
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)' }}>{user?.username}</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{user?.role}</p>
                        </div>
                    </div>
                </div>
                <button onClick={logout} className="nav-link" style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer', justifyContent: 'flex-start' }}>
                    <LogOut size={20} />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
