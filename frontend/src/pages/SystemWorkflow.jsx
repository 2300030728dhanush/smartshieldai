import React, { useState } from 'react';
import { Share2, AlertTriangle, Radio, Activity, Navigation, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { showToast } from '../lib/toast';

const SystemWorkflow = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { title: "Disaster Detected", icon: <AlertTriangle size={20} />, text: "External API flags a severe storm or hazard inside the delivery grid.", action: "Simulate Disaster Trigger" },
    { title: "Workers Receive Alert", icon: <Radio size={20} />, text: "Push notifications dispatched instantly to all active devices in the zone.", action: "Broadcast Alert" },
    { title: "AI Checks Affected Areas", icon: <Activity size={20} />, text: "Machine learning engine cross-references live map risk topology and constraints.", action: "Run Deep AI Scan" },
    { title: "Find Safe High-Demand Zones", icon: <Navigation size={20} />, text: "System dynamically recalibrates local target clusters for isolated work.", action: "Calculate Safe Routes" },
  ];

  const handleNext = () => {
    if (activeStep < steps.length + 1) {
       setActiveStep(prev => prev + 1);
       if (activeStep < steps.length) {
         showToast(`System Execution: ${steps[activeStep].title}`, 'success');
       }
    }
  };

  const handleReset = () => {
    setActiveStep(0);
    showToast('Simulation pipeline has been flushed and reset.', 'warning');
  };

  return (
    <div className="flex-col gap-6 animate-fade-in text-main">
      <div className="flex items-center gap-2" style={{ marginBottom: '1rem' }}>
        <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '8px' }}>
          <Share2 size={24} color="white" />
        </div>
        <h2 className="text-2xl">Automated Verification Workflow</h2>
      </div>
      
      <p className="text-muted" style={{ maxWidth: '800px', lineHeight: 1.6 }}>
         This interactive simulator demonstrates exactly how the SmartShield AI pipeline executes the moment an anomaly is detected on the grid.
      </p>

      <div className="glass-panel" style={{ maxWidth: '800px', padding: '2rem' }}>
        <div className="flex-col gap-0 relative">
          <div style={{ position: 'absolute', left: '23px', top: '20px', bottom: '20px', width: '2px', background: 'var(--border)', zIndex: 0 }}></div>
          
          {steps.map((step, idx) => {
            const isActive = idx === activeStep;
            const isCompleted = idx < activeStep;
            
            return (
              <div key={idx} className="flex gap-6 relative" style={{ marginBottom: idx === steps.length - 1 ? '1.5rem' : '2.5rem', zIndex: 1, opacity: isCompleted || isActive ? 1 : 0.4, transition: 'opacity 0.4s ease' }}>
                 <div style={{ 
                   width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                   background: isCompleted ? 'var(--success)' : isActive ? 'var(--primary)' : 'var(--surface)',
                   border: `2px solid ${isActive ? 'var(--primary)' : 'var(--border)'}`,
                   boxShadow: isActive ? '0 0 20px rgba(79, 70, 229, 0.6)' : 'none',
                   transition: 'all 0.4s ease', color: 'white'
                 }}>
                   {isCompleted ? <CheckCircle2 size={24} /> : step.icon}
                 </div>
                 
                 <div className="flex-col gap-2" style={{ flex: 1, paddingTop: '0.5rem' }}>
                    <h3 className="text-lg" style={{ color: isCompleted ? 'var(--success)' : 'white' }}>{step.title}</h3>
                    <p className="text-muted text-sm">{step.text}</p>
                    {isActive && (
                      <button onClick={handleNext} className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '0.5rem', boxShadow: '0 8px 20px rgba(79, 70, 229, 0.3)', padding: '0.6rem 2rem' }}>
                        {step.action}
                      </button>
                    )}
                 </div>
              </div>
            );
          })}
          
          {/* Final Resolution Split */}
          <div className="flex gap-6 relative" style={{ zIndex: 1, opacity: activeStep >= steps.length ? 1 : 0.4, transition: 'opacity 0.4s ease' }}>
             <div style={{ width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: activeStep >= steps.length ? 'var(--success)' : 'var(--surface)', border: `2px solid var(--border)`, color: 'white', boxShadow: activeStep >= steps.length ? '0 0 25px rgba(16, 185, 129, 0.5)' : 'none' }}>
               <ShieldCheck size={24} />
             </div>
             
             <div className="flex-col gap-4" style={{ flex: 1, paddingTop: '0.5rem' }}>
                <h3 className="text-lg">AI Resolution Engaged</h3>
                {activeStep >= steps.length && (
                  <div className="grid grid-cols-2" style={{ gap: '1rem', marginTop: '1rem' }}>
                     <div className="glass-panel" style={{ padding: '1.5rem', borderTop: '3px solid var(--primary)', background: 'linear-gradient(to bottom, rgba(79, 70, 229, 0.1), transparent)' }}>
                        <h4 className="text-lg" style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>If Safe Work Exists</h4>
                        <p className="text-sm text-muted" style={{ marginBottom: '1.5rem' }}>Dashboard seamlessly reroutes workers to mapped blue zones.</p>
                        <button onClick={() => showToast('AI UI Rerouting deployed to worker devices.', 'success')} className="btn btn-outline" style={{width: '100%', borderColor: 'var(--primary)', color: 'var(--primary)'}}>Recommend Zones</button>
                     </div>
                     <div className="glass-panel" style={{ padding: '1.5rem', borderTop: '3px solid var(--success)', background: 'linear-gradient(to bottom, rgba(16, 185, 129, 0.1), transparent)' }}>
                        <h4 className="text-lg" style={{ color: 'var(--success)', marginBottom: '0.5rem' }}>If No Safe Work</h4>
                        <p className="text-sm text-muted" style={{ marginBottom: '1.5rem' }}>System invokes parametric contract coverage instantly.</p>
                        <button onClick={() => showToast('Smart contract payout triggered for $1,240.00!', 'success')} className="btn btn-primary" style={{width: '100%', background: 'var(--success)', boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)'}}>Trigger Payout Flow</button>
                     </div>
                  </div>
                )}
             </div>
          </div>
        </div>
        
        {activeStep >= steps.length && (
          <div className="flex justify-end" style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
            <button onClick={handleReset} className="btn btn-outline" style={{ color: 'var(--text-muted)' }}>↻ Rewind Simulation</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemWorkflow;
