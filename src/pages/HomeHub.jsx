import React from 'react';
import { ArrowLeft, Grid, ArrowUpRight, RotateCcw } from 'lucide-react';
import './HomeHub.css';

const HomeHub = () => {
    return (
        <div className="home-hub animate-fade-in">
            {/* Header Area */}
            <header className="hub-header">
                <button className="btn-icon-circular">
                    <ArrowLeft size={20} strokeWidth={1.5} />
                </button>
                <h1 className="hub-title">Health Check</h1>
                <button className="btn-icon-circular">
                    <Grid size={18} strokeWidth={1.5} />
                </button>
            </header>

            {/* Toggle */}
            <div className="toggle-pill delay-100 animate-fade-in">
                <button>Fat</button>
                <button className="active">Muscle</button>
            </div>

            {/* Hero Illustration Area */}
            <div className="character-container animate-fade-in delay-200">
                <div className="character-silhouette"></div>

                {/* Top Node */}
                <div className="data-node" style={{ top: '60px', right: '35%' }}>
                    <div className="node-dot"></div>
                </div>

                {/* Callout Box 1 (Left Chest) */}
                <div className="callout-box" style={{ top: '160px', left: '10%' }}>
                    <div className="text-2xl font-light mb-1">
                        2.9 <span className="text-xs text-secondary">lbs</span>
                    </div>
                    <div className="text-sm font-light text-secondary mb-2">Pectoral muscles</div>
                    <div className="text-xs" style={{
                        display: 'inline-block',
                        padding: '4px 10px',
                        borderRadius: '12px',
                        background: 'rgba(255,255,255,0.1)',
                        color: 'rgba(255,255,255,0.8)'
                    }}>102%</div>
                    <div className="text-xs ml-2" style={{
                        display: 'inline-block',
                        padding: '4px 10px',
                        borderRadius: '12px',
                        background: 'rgba(255,255,255,0.1)',
                        color: 'rgba(255,255,255,0.6)'
                    }}>Low</div>
                </div>

                {/* Node pointing to callout */}
                <div className="data-node" style={{ top: '220px', left: '60%' }}>
                    <div className="node-dot"></div>
                    {/* Connector Line approx */}
                    <div className="connector-line" style={{ width: '60px', height: '1px', left: '-60px', top: '4px', transform: 'rotate(-25deg)' }}></div>
                </div>

                {/* Lower Right Node */}
                <div className="data-node" style={{ top: '320px', right: '25%' }}>
                    <div className="node-dot"></div>
                </div>
            </div>

            {/* 3D view controls */}
            <div className="footer-controls animate-fade-in delay-300">
                <div style={{ fontSize: '10px' }}>&lt;</div>
                <RotateCcw size={14} />
                <div style={{ fontSize: '10px' }}>&gt;</div>
            </div>

            {/* Body Report Section (Bottom frosted card) */}
            <div className="body-report-card animate-fade-in delay-300">
                <div className="report-header">
                    <h2 className="text-base font-normal">Body Report</h2>
                    <button className="btn-icon-circular" style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.15)' }}>
                        <ArrowUpRight size={16} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Scale */}
                <div className="precision-scale mb-2">
                    <div className="ticks-container">
                        {[...Array(60)].map((_, i) => (
                            <div key={i} className={`tick ${i % 10 === 0 ? 'major' : ''}`}></div>
                        ))}
                    </div>
                    <div className="scale-indicator"></div>
                </div>
                <div className="flex-between text-xs text-secondary mt-2 px-1">
                    <span>Low</span>
                    <span>Normal</span>
                    <span>High</span>
                </div>

                <div className="stat-grid mt-6">
                    <div className="stat-item">
                        <div className="stat-label">
                            <span className="status-dot mr-2" style={{ background: 'rgba(255,255,255,0.3)' }}></span>
                            Total Muscle Mass
                        </div>
                        <div className="stat-value">58.4 lbs</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-label">
                            <span className="status-dot status-green mr-2"></span>
                            Vascular Fat
                        </div>
                        <div className="stat-value">5 level</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-label">
                            <span className="status-dot status-red mr-2"></span>
                            Sub Fat
                        </div>
                        <div className="stat-value">+ 37.6 kcal</div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default HomeHub;
