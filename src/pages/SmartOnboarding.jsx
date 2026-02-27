import React, { useState } from 'react';
import { ChevronRight, ArrowRight, User, Activity, Settings, CheckCircle2 } from 'lucide-react';
import './SmartOnboarding.css';

const SmartOnboarding = ({ onComplete }) => {
    const [step, setStep] = useState(1);

    const handleNext = () => {
        if (step < 4) {
            setStep(step + 1);
        } else {
            onComplete();
        }
    };

    return (
        <div className="onboarding-container flex-col p-4 animate-fade-in">
            {/* Progress Bar */}
            <div className="w-full flex-center pt-8 mb-8 gap-2">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={`progress-pip ${step >= i ? 'active' : ''}`} />
                ))}
            </div>

            {/* Content Area */}
            <div className="flex-1 flex-col justify-center">
                {step === 1 && (
                    <div className="step-content animate-fade-in">
                        <div className="icon-wrapper mb-6 mx-auto"><User size={32} /></div>
                        <h1 className="text-3xl font-light text-center mb-2">Welcome to Revivex</h1>
                        <p className="text-secondary text-center mb-8">Let's set the foundation for your personalized wellness ecosystem.</p>

                        <div className="form-group mb-4">
                            <label className="text-xs text-secondary mb-2 block">FULL NAME</label>
                            <input type="text" className="glass-input" placeholder="e.g. Alex" defaultValue="Alex" />
                        </div>
                        <div className="grid-2-col gap-4 mb-4">
                            <div className="form-group">
                                <label className="text-xs text-secondary mb-2 block">AGE</label>
                                <input type="number" className="glass-input" defaultValue="28" />
                            </div>
                            <div className="form-group">
                                <label className="text-xs text-secondary mb-2 block">SEX</label>
                                <select className="glass-input">
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                            </div>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="step-content animate-fade-in">
                        <div className="icon-wrapper mb-6 mx-auto"><Settings size={32} /></div>
                        <h1 className="text-3xl font-light text-center mb-2">Lifestyle Profile</h1>
                        <p className="text-secondary text-center mb-8">Help us understand your current habits.</p>

                        <label className="text-xs text-secondary mb-2 block">PRIMARY GOAL</label>
                        <div className="grid-2-col gap-3 mb-6">
                            {['Longevity', 'Energy', 'Weight Loss', 'Muscle'].map((goal, i) => (
                                <button key={goal} className={`goal-btn ${i === 1 ? 'active' : ''}`}>
                                    {goal}
                                </button>
                            ))}
                        </div>

                        <label className="text-xs text-secondary mb-2 block">SLEEP HABITS</label>
                        <select className="glass-input">
                            <option value="good">7-8 hours (Consistent)</option>
                            <option value="fair">5-6 hours (Irregular)</option>
                            <option value="poor">Less than 5 hours</option>
                        </select>
                    </div>
                )}

                {step === 3 && (
                    <div className="step-content animate-fade-in">
                        <div className="icon-wrapper mb-6 mx-auto"><Activity size={32} /></div>
                        <h1 className="text-3xl font-light text-center mb-2">Connect Devices</h1>
                        <p className="text-secondary text-center mb-8">Sync your wearables for real-time insights.</p>

                        <div className="connect-card glass-panel mb-3 flex-between">
                            <div className="flex-center">
                                <div className="device-icon apple"></div>
                                <span className="ml-3">Apple Health</span>
                            </div>
                            <span className="text-xs text-secondary">Connect</span>
                        </div>

                        <div className="connect-card glass-panel mb-3 flex-between connected">
                            <div className="flex-center">
                                <div className="device-icon oura"></div>
                                <span className="ml-3">Oura Ring</span>
                            </div>
                            <span className="text-xs text-green-400 flex-center"><CheckCircle2 size={14} className="mr-1" /> Connected</span>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div className="step-content animate-fade-in">
                        <div className="hero-glow" style={{ opacity: 0.5, top: '30%', filter: 'blur(60px)' }}></div>
                        <h1 className="text-3xl font-light text-center mb-4 relative z-10">Revivex Labs</h1>
                        <div className="glass-card p-6 text-center relative z-10">
                            <div className="mb-4">
                                <span className="badge badge-accent mb-2">Recommended</span>
                            </div>
                            <h3 className="text-xl mb-2">Complete Blood Panel</h3>
                            <p className="text-secondary text-sm mb-6">Schedule a test to unlock deep personalized biomarker insights.</p>
                            <button className="btn-secondary mb-3 w-full">Schedule Test Now</button>
                            <button className="text-xs text-secondary bg-transparent border-0 underline" onClick={handleNext}>Skip for now</button>
                        </div>
                    </div>
                )}
            </div>

            {/* Bottom Actions */}
            <div className="pb-8 pt-4">
                {step < 4 ? (
                    <button className="btn-primary w-full flex-center" onClick={handleNext}>
                        Continue <ChevronRight size={18} className="ml-2" />
                    </button>
                ) : (
                    <button className="btn-primary w-full flex-center" onClick={handleNext}>
                        Enter the Hub <ArrowRight size={18} className="ml-2" />
                    </button>
                )}
            </div>
        </div>
    );
};

export default SmartOnboarding;
