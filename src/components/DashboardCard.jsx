import React from 'react';
import './DashboardCard.css';

const DashboardCard = ({ title, value, unit, icon: Icon, color, extra, children }) => {
    return (
        <div className="glass-card dashboard-card delay-100 animate-fade-in">
            <div className="card-header flex-between">
                <span className="card-title text-sm text-secondary">{title}</span>
                {Icon && <Icon size={16} strokeWidth={2} style={{ color: color || 'var(--text-secondary)' }} />}
            </div>

            <div className="card-body">
                <div className="card-value-container">
                    <span className="text-3xl font-light">{value}</span>
                    {unit && <span className="text-sm text-tertiary ml-1">{unit}</span>}
                </div>

                {extra && (
                    <div className="card-extra mt-2 flex-center" style={{ justifyContent: 'flex-start' }}>
                        {extra}
                    </div>
                )}
            </div>

            {children && <div className="card-content mt-3">{children}</div>}
        </div>
    );
};

export default DashboardCard;
