import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { X, Cpu, Smartphone, ShieldCheck, Terminal, Play, RotateCcw, Award, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, isOpen, onClose }: ProjectDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'code'>('info');
  const [logs, setLogs] = useState<string[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Reset simulator logs when opening
      setLogs(['[HUD] Press "RUN DIAGNOSTICS" to trigger real-time robot hardware simulator...']);
      setIsSimulating(false);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!project) return null;

  // Real-time logging simulation sequence for robotics HUD charm!
  const triggerSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setLogs(['[INIT] Initiating Sirius_OS v1.02 firmware suite...', '[OK] Dual-core Cortex processor synced.']);

    const steps = [
      `[OK] Connected MCU: ${project.specs.mcu || 'Default Board'}`,
      `[OK] Calibrated sensors: ${(project.specs.sensors || []).join(', ') || 'No sensors'}`,
      `[OK] Testing actuators: ${(project.specs.actuators || []).join(', ') || 'No actuators'}`,
      `[BOOT] Deploying logic built via ${(project.specs.languages || []).join(', ')}`,
      '[INFO] Simulating 100-loop PID motor controls...',
      '[WARNING] Target drift offset: 0.12% adjusted...',
      '[SUCCESS] System calibration tests: passed with 100% precision.',
      `[COMPLETE] Project "${project.title}" Telemetry: EXCELLENT`
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, step]);
        if (index === steps.length - 1) {
          setIsSimulating(false);
        }
      }, (index + 1) * 450);
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-surface-container-lowest/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel border border-primary-container/30 rounded-xl shadow-[0_0_40px_rgba(0,229,255,0.25)] flex flex-col z-10"
          >
            {/* Elegant Header with HUD accent */}
            <div className="flex items-center justify-between p-6 border-b border-surface-variant/40 bg-surface-container/30 relative">
              <div className="absolute top-0 left-0 w-24 h-[2px] bg-primary-container" />
              
              <div className="flex items-center gap-3">
                <div className="p-1 px-2.5 rounded bg-primary-container/10 border border-primary-container/30">
                  <Cpu className="w-5 h-5 text-primary-container animate-pulse" />
                </div>
                <div>
                  <h3 className="font-display text-xl lg:text-2xl font-bold text-primary">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[10px] text-on-surface-variant tracking-wider uppercase">
                    Model: Sirius_HW_Corev1
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 text-on-surface-variant hover:text-primary-container hover:bg-surface-variant/30 rounded-lg transition-all duration-300"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inner scrollable area */}
            <div className="p-6 space-y-8 flex-grow">
              {/* Image banner & Specs overview */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-6 relative aspect-video rounded-lg overflow-hidden border border-surface-variant">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>

                <div className="md:col-span-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="font-mono text-[10px] text-primary-container uppercase tracking-wider bg-primary-container/10 px-2.5 py-1 rounded inline-block">
                      Technical Architecture
                    </span>

                    <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                      {project.fullDescription}
                    </p>
                  </div>

                  {/* Badges list */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono bg-primary-container/10 border border-primary-container/30 text-primary px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tab navigation */}
              <div className="border-b border-surface-variant/40 flex gap-4">
                <button
                  onClick={() => setActiveTab('info')}
                  className={`pb-2.5 font-mono text-sm uppercase px-2 hover:text-primary-container transition-all relative ${
                    activeTab === 'info' ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  System Manual
                  {activeTab === 'info' && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('code')}
                  className={`pb-2.5 font-mono text-sm uppercase px-2 hover:text-primary-container transition-all relative ${
                    activeTab === 'code' ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  Source Code
                  {activeTab === 'code' && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary" />
                  )}
                </button>
              </div>

              {/* Tab Display contents */}
              {activeTab === 'info' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Specs column */}
                  <div className="space-y-4 bg-surface-container/30 p-5 rounded-lg border border-surface-variant/20">
                    <h4 className="font-display text-sm font-semibold text-[#9cf0ff] uppercase tracking-wider flex items-center gap-1.5 border-b border-surface-variant/30 pb-2">
                      <Smartphone className="w-4 h-4 text-primary" />
                      Hardware Components
                    </h4>

                    <div className="space-y-3 font-sans text-xs text-on-surface-variant">
                      <div>
                        <span className="font-mono text-primary text-[10px] uppercase block">Microcontroller :</span>
                        <span className="text-on-surface font-medium">{project.specs.mcu || 'Atmega 328P standard Core'}</span>
                      </div>
                      
                      {project.specs.sensors && (
                        <div>
                          <span className="font-mono text-primary text-[10px] uppercase block">Integrated Sensors :</span>
                          <ul className="list-disc list-inside space-y-1 mt-1 font-medium text-on-surface text-xs">
                            {project.specs.sensors.map((s) => <li key={s}>{s}</li>)}
                          </ul>
                        </div>
                      )}

                      {project.specs.actuators && (
                        <div>
                          <span className="font-mono text-primary text-[10px] uppercase block">Drive Actuators :</span>
                          <ul className="list-disc list-inside space-y-1 mt-1 font-medium text-on-surface text-xs">
                            {project.specs.actuators.map((a) => <li key={a}>{a}</li>)}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Achievements column */}
                  <div className="space-y-4 bg-surface-container/30 p-5 rounded-lg border border-surface-variant/20 flex flex-col justify-between">
                    <div className="space-y-4">
                      <h4 className="font-display text-sm font-semibold text-[#9cf0ff] uppercase tracking-wider flex items-center gap-2 border-b border-surface-variant/30 pb-2">
                        <Award className="w-4 h-4 text-primary" />
                        Achievements & Outputs
                      </h4>

                      {project.specs.achievements && (
                        <ul className="space-y-2.5 font-sans text-xs">
                          {project.specs.achievements.map((ach) => (
                            <li key={ach} className="flex gap-2.5 text-on-surface-variant font-medium">
                              <CheckCircle className="w-4 h-4 text-primary-container shrink-0 mt-0.5" />
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-4 border-t border-surface-variant/10 mt-4">
                      <span className="text-[10px] font-mono block text-on-surface-variant uppercase mb-2">Integrated Tech Stack:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techs.map((t) => (
                          <span key={t} className="text-[10px] font-mono bg-surface-variant/40 border border-outline-variant/30 px-2.5 py-0.5 rounded text-on-surface">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-mono bg-surface p-2 border-t border-x border-surface-variant rounded-t-lg text-primary-container">
                    <span>File: sirius_firmware_{project.id}.cpp</span>
                    <span className="text-on-surface-variant">TSX Readonly</span>
                  </div>
                  <pre className="p-4 bg-surface-container-lowest border border-surface-variant rounded-b-lg font-mono text-[12px] text-green-400 overflow-x-auto selection:bg-[#00daf3]/20">
                    <code>{project.codeSnippet}</code>
                  </pre>
                </div>
              )}

              {/* Interactive Telemetry Debug terminal inside modal */}
              <div className="space-y-3 pt-3 border-t border-surface-variant/40">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-[#c3f5ff] flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-primary-container" />
                    Sirius HUD Sandbox Hardware Debugger
                  </span>

                  <button
                    onClick={triggerSimulation}
                    disabled={isSimulating}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-container text-surface-container-lowest font-mono text-[11px] font-bold tracking-wider rounded border border-primary-container hover:bg-transparent hover:text-primary-container transition-all cursor-pointer shadow-[0_0_10px_rgba(0,229,255,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSimulating ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                        RUNNING...
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        RUN DIAGNOSTICS
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 bg-[#000d27] border border-[#112240] rounded-lg font-mono text-xs text-on-surface-variant space-y-1.5 max-h-[140px] overflow-y-auto">
                  {logs.map((log, index) => {
                    const isOk = log.includes('[OK]') || log.includes('[SUCCESS]');
                    const isWarning = log.includes('[WARNING]');
                    const isInit = log.includes('[INIT]');
                    
                    let textColor = 'text-on-surface-variant';
                    if (isOk) textColor = 'text-green-400';
                    if (isWarning) textColor = 'text-yellow-400';
                    if (isInit) textColor = 'text-cyan-400';

                    return (
                      <div key={index} className={`leading-relaxed ${textColor}`}>
                        {log}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Accent */}
            <div className="p-4 bg-surface-container-lowest border-t border-surface-variant/20 flex items-center justify-between text-xs font-mono text-on-surface-variant">
              <span>Secure connection: localhost:3000 -&gt; Siri_MCU</span>
              <span>© 2026 Sirius Admin Systems</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
