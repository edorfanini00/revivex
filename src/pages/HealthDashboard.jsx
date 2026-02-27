import React from 'react';
import { ArrowLeft, Grip } from 'lucide-react';
import './HealthDashboard.css';

const HealthDashboard = () => {
    return (
        <div className="health-dashboard animate-fade-in">
            <header className="dashboard-header mb-6">
                <button className="btn-icon-circular">
                    <ArrowLeft size={20} strokeWidth={1.5} />
                </button>
                <h1 className="dashboard-title">Body Report</h1>
                <button className="btn-icon-circular">
                    <Grip size={18} strokeWidth={1.5} />
                </button>
            </header>

            {/* Main Body Fat Section */}
            <section className="mb-4">
                <div className="body-fat-header">
                    <span className="text-secondary font-light">Body Fat</span>
                    <div className="time-filters">
                        <span>Week</span>
                        <span className="active">Month</span>
                        <span>Year</span>
                    </div>
                </div>

                <div className="metric-large">
                    <span className="metric-value">53</span><span className="metric-unit">%</span>
                    <div className="metric-trend">
                        <span className="status-dot status-green"></span> 1.2% vs last month
                    </div>
                </div>

                {/* Complex Chart Visualization */}
                <div className="chart-container-large mt-6">
                    <div className="chart-grid-line" style={{ top: '33%' }}></div>
                    <div className="chart-grid-line" style={{ top: '66%' }}></div>

                    <div className="chart-bars-container">
                        {/* Generate random bars for appearance */}
                        {[...Array(60)].map((_, i) => (
                            <div
                                key={i}
                                className={`chart-bar-item ${i === 42 ? 'active' : ''}`}
                                style={{ height: `${Math.random() * 50 + 20}%` }}
                            ></div>
                        ))}
                    </div>

                    {/* Smooth overlay line (abstract representation of the sine wave trend) */}
                    <svg className="chart-overlay-line" viewBox="0 0 100 40" preserveAspectRatio="none">
                        <path
                            d="M0,20 Q10,10 20,25 T40,15 T60,25 T80,10 T100,20"
                            fill="none"
                            stroke="rgba(255,255,255,0.4)"
                            strokeWidth="0.5"
                        />
                        <path
                            d="M0,20 Q10,10 20,25 T40,15 T60,25 T80,10 T100,20 L100,40 L0,40 Z"
                            fill="url(#chartFill)"
                            stroke="none"
                        />
                        <defs>
                            <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="100%">
                                <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
                                <stop offset="100%" stopColor="transparent" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                <div className="x-axis-labels">
                    <span>June</span>
                    <span>July</span>
                    <span>Aug</span>
                    <span>Sep</span>
                </div>
            </section>

            {/* Grid Dashboard Cards */}
            <div className="dashboard-grid-layout">

                {/* BMR Card */}
                <div className="metric-card animate-fade-in delay-100">
                    <div className="metric-card-header">
                        <span className="card-title-sm">BMR</span>
                        <div className="card-trend-sm">
                            <span className="status-dot status-green"></span> 2.2%
                        </div>
                    </div>
                    <div className="card-value-display mt-2">
                        <span className="card-val">1048</span>
                        <span className="card-unit">Kcal</span>
                    </div>
                    <div className="sparkline-container mt-auto">
                        <svg width="100%" height="100%" viewBox="0 0 100 30" preserveAspectRatio="none">
                            <path d="M0,25 Q15,10 25,20 T45,15 T65,25 T85,5 T100,20" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
                        </svg>
                    </div>
                </div>

                {/* BMI Card */}
                <div className="metric-card animate-fade-in delay-100">
                    <div className="metric-card-header">
                        <span className="card-title-sm">BMI</span>
                        <div className="card-trend-sm text-secondary">
                            <span className="status-dot status-red"></span> Risk
                        </div>
                    </div>

                    <div className="radial-progress-container mt-4 mb-2">
                        <div className="radial-track"></div>
                        <div className="radial-indicator"></div>
                        <div className="radial-inner">
                            <svg width="30" height="30" viewBox="0 0 30 30">
                                <path d="M0,15 Q7.5,5 15,15 T30,15" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
                            </svg>
                        </div>
                    </div>

                    <div className="flex-between w-full mt-auto text-xs">
                        <span className="card-val">33.5</span>
                        <span className="text-secondary opacity-50">• 18-24</span>
                    </div>
                </div>

                {/* Sub Fat Card */}
                <div className="metric-card animate-fade-in delay-200">
                    <div className="metric-card-header">
                        <span className="card-title-sm">Sub Fat</span>
                        <div className="card-trend-sm">
                            <span className="status-dot status-red"></span> -0.7%
                        </div>
                    </div>
                    <div className="card-value-display mt-2">
                        <span className="card-val">37.6</span>
                        <span className="card-unit">Kcal</span>
                    </div>
                    <div className="sparkline-container mt-auto">
                        <svg width="100%" height="100%" viewBox="0 0 100 30" preserveAspectRatio="none">
                            <path d="M0,10 L25,25 L45,15 L65,25 L85,10 L100,20" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                            <path d="M0,10 L25,25 L45,15" fill="none" stroke="var(--accent-red)" strokeWidth="1.5" />
                        </svg>
                    </div>
                </div>

                {/* Body Age Card - Takes full width */}
                <div className="metric-card animate-fade-in delay-200" style={{ gridColumn: '1 / -1', minHeight: '120px' }}>
                    <div className="metric-card-header w-full flex-between">
                        <span className="card-title-sm">Body Age</span>
                        <span className="card-title-sm" style={{ alignSelf: 'center', position: 'absolute', width: '100%', textAlign: 'center', left: 0 }}>
                            <span style={{ fontSize: '1.5rem', fontWeight: 200 }}>28</span>
                        </span>
                        <div className="card-trend-sm">
                            <span className="status-dot" style={{ background: 'var(--text-primary)' }}></span> Excellent
                        </div>
                    </div>

                    <div className="body-age-scale mt-auto">
                        <div className="scale-line">
                            {[...Array(40)].map((_, i) => (
                                <div key={i} className={`scale-tick ${i === 28 ? 'scale-tick-active' : ''}`} style={{ height: i % 10 === 0 ? '10px' : '6px' }}></div>
                            ))}
                        </div>
                        <div className="scale-labels">
                            <span>1</span>
                            <span>99</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default HealthDashboard;
