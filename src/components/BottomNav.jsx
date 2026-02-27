import React from 'react';
import { NavLink } from 'react-router-dom';
import { Activity, Grip, LayoutDashboard, Clock, Settings } from 'lucide-react';
import './BottomNav.css';

const BottomNav = () => {
    // Matching the icons shown in the middle screen roughly
    const navItems = [
        { id: 'health', icon: Activity, path: '/' },
        { id: 'train', icon: Grip, path: '/train' },
        { id: 'fuel', icon: LayoutDashboard, path: '/fuel' },
        { id: 'restore', icon: Clock, path: '/restore' },
        { id: 'lab', icon: Settings, path: '/lab' },
    ];

    return (
        <nav className="bottom-nav-container">
            <div className="bottom-nav glass-nav">
                {navItems.map((item, index) => (
                    <NavLink
                        key={item.id}
                        to={item.path}
                        className={({ isActive }) =>
                            `nav-icon-wrapper ${isActive ? 'active' : ''}`
                        }
                    >
                        {item.id === 'health' ? (
                            // Add the custom dark circle background for the active home button
                            <div className="home-btn-bg">
                                <item.icon size={20} strokeWidth={1.5} className="nav-icon" />
                            </div>
                        ) : (
                            <item.icon size={22} strokeWidth={1.5} className="nav-icon" />
                        )}

                        {/* The small activity dots shown under unselected icons */}
                        {index === 4 && <div className="activity-pulse-dot"></div>}

                    </NavLink>
                ))}
            </div>
        </nav>
    );
};

export default BottomNav;
