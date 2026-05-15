/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Lock, 
  Terminal, 
  Database, 
  Server, 
  Fingerprint, 
  AlertCircle,
  TrendingUp,
  Globe,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Sector = 'Banking' | 'Medical' | 'Power Grid';
type SecurityStatus = 'SECURE' | 'ANOMALY' | 'CRITICAL';

interface LogEntry {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

interface SyntheticData {
  id: string;
  pattern: string;
  risk_score: number;
  confidence: string;
  source_cluster: string;
}

export default function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [nodeId, setNodeId] = useState('');
  const [nodeInput, setNodeInput] = useState('');
  const [sector, setSector] = useState<Sector>('Banking');
  const [status, setStatus] = useState<SecurityStatus>('SECURE');
  const [updateBuffer, setUpdateBuffer] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [accuracy, setAccuracy] = useState([46.3, 78.9, 94.2]);
  const [currentAccuracyStep, setCurrentAccuracyStep] = useState(0);
  const [syntheticRecords, setSyntheticRecords] = useState<SyntheticData[]>([]);
  const [threatLogs, setThreatLogs] = useState<LogEntry[]>([]);
  const [isVaultAnalysed, setIsVaultAnalysed] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);
  const threatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    if (threatEndRef.current) {
      threatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, threatLogs]);

  const addLog = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { timestamp, message, type }]);
  };

  const addThreatLog = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'error') => {
    const timestamp = new Date().toLocaleTimeString();
    setThreatLogs(prev => [...prev, { timestamp, message, type }]);
  };

  const authenticate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nodeInput.trim()) {
      addLog("Authentication failed: Node_ID required.", "error");
      return;
    }
    setNodeId(nodeInput);
    setIsAuth(true);
    addLog(`[TOKEN VALIDATION] Node ${nodeInput} authenticated.`, "success");
    addLog("System status: ENFORCING ZERO TRUST.", "info");
    addLog(`Domain Adaptation: Switched to ${sector} protocol.`, "info");
  };

  const processUpdate = () => {
    if (!updateBuffer.trim()) return;

    setIsProcessing(true);
    setIsVaultAnalysed(false);
    setCurrentAccuracyStep(0);
    const val = parseFloat(updateBuffer);
    const hasAttackKeyword = updateBuffer.toLowerCase().includes('attack') || updateBuffer.toLowerCase().includes('malicious');
    const isOutlier = !isNaN(val) && (val > 1000 || val < -1000);
    const isMalicious = hasAttackKeyword || isOutlier;

    addLog(`Initializing Federated Aggregation for Node ${nodeId}...`, "info");
    addLog("Checking for Adversarial Patterns...", "info");

    setTimeout(() => {
      if (isMalicious) {
        setStatus('CRITICAL');
        // Threat Intelligence Logging
        if (sector === 'Power Grid') {
          addThreatLog("⚠️ CRITICAL: GRID FREQUENCY ANOMALY DETECTED!", "error");
          addThreatLog(`ATTACKING NODE: ${nodeId} (Segment: NW-Grid-Sector-4)`, "error");
          addThreatLog("METHOD: Desync-Pulse Gradient Injection", "warning");
          addThreatLog("ACTION: Segment Isolation Engaged. Updates Purged.", "info");
        } else if (sector === 'Banking') {
          addThreatLog("⚠️ FRAUD ALERT: MALICIOUS GRADIENTS DISCOVERED!", "error");
          addThreatLog(`ATTACKING NODE: ${nodeId} (Origin: External Relay)`, "error");
          addThreatLog("METHOD: Velocity-Spike Poisoning", "warning");
          addThreatLog(`ACTION: Node ${nodeId} Quarantined. Batch Dropped.`, "info");
        } else {
          addThreatLog("⚠️ INTEGRITY FAILURE: NON-BIOLOGICAL GRADIENTS", "error");
          addThreatLog(`ATTACKING NODE: ${nodeId} (Source: Research-Vlan-7)`, "error");
          addThreatLog("METHOD: Latent Space Perturbation", "warning");
          addThreatLog("ACTION: Diagnostic Model Lockdown. Node Barred.", "info");
        }

        // Main Monitor Logging
        addLog(`🚨 CRITICAL FRAUD DETECTED! Source: Node ${nodeId}`, "error");
        addLog(`Adversarial filter triggered. Source Node: ${nodeId} Blacklisted for 10s.`, "error");
        addLog("Coordinate-wise Median Filter applied. Malicious gradients dropped.", "warning");
        
        setTimeout(() => setStatus('SECURE'), 10000);
      } else {
        setStatus('SECURE');
        addLog(`✅ Node ${nodeId} verified. Clean update aggregated.`, "success");
        setCurrentAccuracyStep(2);
        generateSyntheticData();
      }
      setIsProcessing(false);
      setIsVaultAnalysed(true);
      setUpdateBuffer('');
    }, 1500);
  };

  const generateSyntheticData = () => {
    const sectorsData: Record<Sector, SyntheticData[]> = {
      'Banking': [
        { id: `BF-${Math.floor(Math.random()*1000)}`, pattern: 'Layered Velocity Spike', risk_score: 89, confidence: 'High', source_cluster: 'Europe-A1' },
        { id: `BF-${Math.floor(Math.random()*1000)}`, pattern: 'Cross-Border Smurfing', risk_score: 72, confidence: 'Med', source_cluster: 'Asia-Z9' },
        { id: `BF-${Math.floor(Math.random()*1000)}`, pattern: 'Dormant Account Awakening', risk_score: 94, confidence: 'High', source_cluster: 'Americas-C3' },
      ],
      'Medical': [
        { id: `MD-${Math.floor(Math.random()*1000)}`, pattern: 'Rare Pathogen Correlation', risk_score: 15, confidence: 'High', source_cluster: 'Global-Bio' },
        { id: `MD-${Math.floor(Math.random()*1000)}`, pattern: 'Anomalous Cell Proliferation', risk_score: 98, confidence: 'Critical', source_cluster: 'Research-L4' },
        { id: `MD-${Math.floor(Math.random()*1000)}`, pattern: 'Drug Synergy Detection', risk_score: 12, confidence: 'High', source_cluster: 'Pharma-X' },
      ],
      'Power Grid': [
        { id: `PG-${Math.floor(Math.random()*1000)}`, pattern: 'Load-Imbalance In-rush', risk_score: 65, confidence: 'Med', source_cluster: 'Texas-Node' },
        { id: `PG-${Math.floor(Math.random()*1000)}`, pattern: 'Frequency Deviation Harmonic', risk_score: 91, confidence: 'High', source_cluster: 'Nordic-Grid' },
        { id: `PG-${Math.floor(Math.random()*1000)}`, pattern: 'Substation Cascade Prediction', risk_score: 88, confidence: 'High', source_cluster: 'Pacific-NE' },
      ]
    };
    setSyntheticRecords(sectorsData[sector]);
    addLog(`"The framework has successfully learned [${sector} Patterns] without accessing private local data."`, "success");
  };

  if (!isAuth) {
    return (
      <div className="min-h-screen bg-[#0A0B0E] text-slate-300 font-sans flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full border border-slate-800 bg-[#12141A] p-8 rounded-lg shadow-2xl"
        >
          <div className="flex justify-center mb-6">
            <Fingerprint className="w-16 h-16 animate-pulse text-emerald-500" />
          </div>
          <h1 className="text-2xl font-bold text-center mb-2 tracking-tight text-white uppercase italic">Nexus Sentinel</h1>
          <p className="text-slate-500 text-xs text-center mb-8 uppercase tracking-widest">[ PROTOCOL: ZERO TRUST ENFORCEMENT ]</p>
          
          <form onSubmit={authenticate} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase text-slate-500 font-bold ml-1 tracking-widest text-left block">Universal Node Identifier</label>
              <div className="relative">
                <Terminal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                <input 
                  autoFocus
                  type="text" 
                  value={nodeInput}
                  onChange={(e) => setNodeInput(e.target.value)}
                  placeholder="Enter Node_ID..."
                  className="w-full bg-black border border-slate-800 rounded py-3 pl-10 pr-4 text-sm font-mono focus:outline-none focus:border-emerald-500 transition-colors placeholder:text-slate-800"
                  id="node-id-input"
                />
              </div>
            </div>
            <button 
              type="submit"
              className="w-full bg-emerald-600 border border-emerald-500 text-white py-3 rounded hover:bg-emerald-500 transition-all font-bold tracking-widest group flex items-center justify-center gap-2 uppercase text-xs"
              id="auth-submit"
            >
              VALIDATE TOKEN
              <Lock className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </button>
          </form>
          
          <div className="mt-8 text-[10px] text-slate-700 uppercase text-center space-y-1 font-mono">
            <p>System status: WAITING FOR AUTHENTICATION</p>
            <p>© 2026 NEXUS CORE • ADVERSARIAL RESILIENCE v4.0.2</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-[#0A0B0E] text-slate-300 font-sans flex flex-col overflow-hidden">
      {/* TOP NAVIGATION / SYSTEM HEADER */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0F1117] shrink-0">
        <div className="flex items-center space-x-4">
          <div className={`w-3 h-3 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)] ${status === 'CRITICAL' ? 'bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'bg-emerald-500'}`}></div>
          <h1 className="text-lg font-bold tracking-tight text-white uppercase">Nexus Sentinel Hub</h1>
          <span className="text-[10px] font-mono px-2 py-1 bg-slate-800 rounded border border-slate-700 text-slate-400">v4.0.2-SECURE</span>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex gap-1">
            {(['Banking', 'Medical', 'Power Grid'] as Sector[]).map((s) => (
              <button
                key={s}
                onClick={() => {
                  setSector(s);
                  addLog(`Domain Adaptation: Protocol shift to ${s}.`, 'info');
                }}
                className={`px-3 py-1 rounded text-[10px] font-bold transition-all border ${
                  sector === s 
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/50' 
                  : 'bg-black/20 text-slate-500 border-slate-800 hover:border-slate-600'
                }`}
                id={`sector-${s.toLowerCase().replace(' ', '-')}`}
              >
                {s.toUpperCase()}
              </button>
            ))}
          </div>
          
          <div className="h-8 w-[1px] bg-slate-800 hidden md:block"></div>

          <div className="flex flex-col items-end">
            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest leading-none mb-1">
              [SYSTEM STATUS: ENFORCING ZERO TRUST]
            </div>
            <div className="text-emerald-400 font-mono text-[11px] leading-none">Verified Node: {nodeId} | Status: {status === 'CRITICAL' ? 'ALERT' : 'PROTECTED'}</div>
          </div>
        </div>
      </header>

      {/* MAIN DASHBOARD CONTENT */}
      <main className="flex-1 flex p-4 gap-4 overflow-hidden">
        {/* LEFT COLUMN: SECURITY & ANALYTICS */}
        <section className="w-[320px] shrink-0 flex flex-col gap-4 overflow-hidden">
          
          {/* THREAT INTELLIGENCE & FRAUD ALERT */}
          <div className="h-[250px] bg-[#1a1c24] border border-red-900/50 rounded-lg flex flex-col overflow-hidden shrink-0">
            <div className="px-3 py-2 bg-red-950/20 border-b border-red-900/30 flex justify-between items-center">
              <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">Threat Intelligence & Analysis</span>
              <ShieldAlert className="w-3 h-3 text-red-500 animate-pulse" />
            </div>
            
            {/* Analysis Summary */}
            <div className="bg-black/60 p-3 border-b border-red-900/10">
              <div className="text-[9px] text-slate-500 uppercase font-bold mb-1 tracking-tighter">Automated Analyst Assessment:</div>
              <div className={`text-[11px] leading-tight transition-all duration-500 ${isVaultAnalysed ? 'opacity-100' : 'opacity-0'}`}>
                {isVaultAnalysed && (
                  <span className={status === 'CRITICAL' ? 'text-red-400 font-bold' : 'text-emerald-500 shadow-emerald-500/10'}>
                    {status === 'CRITICAL' ? (
                      sector === 'Power Grid' ? (
                        "CRITICAL GRID INSTABILITY: Malicious load-desync attempt detected. Gradients indicate a targeted frequency pulse attack on Substation-Alpha. Adversarial filter is active, mitigating substation cascade risk."
                      ) : sector === 'Banking' ? (
                        "FRAUD VECTOR ALERT: Coordinated velocity spike detected. Malware-driven gradient poisoning attempt identified in cross-border settlement patterns. Source node isolated to prevent model corruption."
                      ) : (
                        "DATA CORRUPTION LOGIC: Adversarial gradients detected in patient diagnostic vectors. Non-biological pattern shift indicates a poisoning attempt. VAE reconstruction blocked to preserve data integrity."
                      )
                    ) : (
                      threatLogs.length > 0 
                        ? `PREVIOUS ${sector.toUpperCase()} ATTACK MITIGATED: Resilience filters remain at 100% sensitivity. No latent adversarial remnants found in current aggregation round. System integrity verified.`
                        : `STABLE OPERATIONS [${sector.toUpperCase()}]: Federated aggregation proceeding with zero-trust validation. No anomalies in latent space distribution. Integrity: 99.99%.`
                    )}
                  </span>
                )}
                {!isVaultAnalysed && <span className="text-slate-800 animate-pulse italic font-mono">&gt;&gt;&gt; Scanning Neural Gradients...</span>}
              </div>
            </div>

            <div className="flex-1 p-3 font-mono text-[9px] space-y-1.5 overflow-y-auto custom-scrollbar bg-black/40">
              <AnimatePresence mode="popLayout">
                {threatLogs.length === 0 ? (
                  <div className="text-slate-700 italic border border-slate-900/50 p-2 rounded bg-black/20">
                    &gt;&gt;&gt; Monitoring for gradient poisoning vectors...
                  </div>
                ) : (
                  threatLogs.map((log, idx) => (
                    <motion.div 
                      key={`threat-${idx}`}
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`${
                        log.type === 'error' ? 'text-red-400' : 
                        log.type === 'warning' ? 'text-amber-500' : 'text-slate-400'
                      } border-l border-red-900/20 pl-2`}
                    >
                      <span className="opacity-40">[{log.timestamp}]</span> {log.message}
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
              <div ref={threatEndRef} />
            </div>
          </div>

          {/* LIVE SECURITY MONITOR */}
          <div className="flex-1 bg-[#12141A] border border-slate-800 rounded-lg flex flex-col overflow-hidden">
            <div className="px-3 py-2 bg-slate-800/50 border-b border-slate-800 flex justify-between items-center shrink-0">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Live Security Monitor</span>
              <span className="text-[10px] font-mono text-emerald-500">RESILIENT_FEED</span>
            </div>
            <div className="flex-1 p-3 font-mono text-[10px] space-y-2 overflow-y-auto custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {logs.map((log, idx) => (
                  <motion.div 
                    key={`${log.timestamp}-${idx}`}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`${
                      log.type === 'error' ? 'text-red-500 font-bold bg-red-500/10 p-2 border border-red-500/30 rounded' : 
                      log.type === 'success' ? 'text-emerald-500 text-glow' : 
                      log.type === 'warning' ? 'text-amber-500' : 'text-slate-500'
                    }`}
                  >
                    <span>{idx === logs.length - 1 && log.type !== 'error' ? '>>> ' : ''}</span>
                    <span className="break-words">
                      {log.message}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={logEndRef} />
            </div>
          </div>

          {/* MODEL ANALYTICS PROGRESSION */}
          <div className="h-[240px] shrink-0 bg-[#12141A] border border-slate-800 rounded-lg p-5 flex flex-col relative overflow-hidden">
            <div className="text-[11px] font-bold text-slate-400 uppercase mb-4 flex items-center gap-2 z-10">
              <TrendingUp className="w-3 h-3 text-emerald-500" /> Model Analytics
            </div>
            
            {/* Graph Grid Background */}
            <div className="absolute inset-x-5 top-12 bottom-16 border-l border-b border-slate-800/50 pointer-events-none">
              <div className="absolute inset-0 flex flex-col justify-between">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-full h-[1px] bg-slate-800/30 border-t border-dashed border-slate-800/20"></div>
                ))}
              </div>
            </div>

            <div className="flex-grow flex items-end justify-between gap-4 px-2 z-10">
              {accuracy.map((val, idx) => (
                <div key={idx} className="flex flex-col items-center flex-1 h-full justify-end">
                  <div className="w-full relative group flex flex-col items-center justify-end h-full">
                    <motion.div 
                      key={`${idx}-${currentAccuracyStep}`}
                      initial={{ height: 0 }}
                      animate={{ height: idx <= currentAccuracyStep ? `${val}%` : '0%' }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`w-full rounded-t transition-all ${
                        idx === 2 && currentAccuracyStep === 2 
                          ? 'bg-emerald-500 shadow-[0_-4px_15px_rgba(16,185,129,0.4)]' 
                          : idx === 0 ? 'bg-slate-700' : 'bg-emerald-800/40'
                      }`}
                    />
                    <div className="absolute -top-6 text-[9px] font-mono text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity bg-black px-1 border border-emerald-900 rounded">
                      {val}%
                    </div>
                  </div>
                  <span className={`text-[9px] mt-2 tracking-tighter font-mono ${idx === currentAccuracyStep ? 'font-bold text-emerald-400 underline underline-offset-4' : 'text-slate-600'}`}>
                    {idx === 0 ? 'R1' : idx === 1 ? 'R2' : 'AGGR'}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-800 pt-4">
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-none">Accuracy</span>
                <span className="text-lg font-mono text-white font-bold">{accuracy[currentAccuracyStep]}%</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-none">Integrity</span>
                <span className="text-lg font-mono text-emerald-500 font-bold">99.9%</span>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: SECURE VAULT & CONTROLLER */}
        <section className="flex-1 flex flex-col gap-4 overflow-hidden">
          
          {/* SYNTHETIC DATA FEED (SECURE VAULT) */}
          <div className="flex-1 bg-[#12141A] border border-slate-800 rounded-lg flex flex-col overflow-hidden">
            <div className="px-4 py-3 bg-slate-800/30 border-b border-slate-800 flex justify-between items-center shrink-0">
              <div>
                <h2 className="text-sm font-bold text-white uppercase tracking-tight flex items-center gap-2">
                  <Server className="w-3 h-3 text-emerald-500" /> Secure Vault - Synthetic {sector} Feed
                </h2>
                <p className="text-[10px] text-slate-500 font-mono italic">Reconstructed via VAE Latent Space Sampling</p>
              </div>
              <div className="flex space-x-1">
                 <span className={`px-2 py-1 rounded text-[10px] border ${sector === 'Banking' ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' : 'bg-slate-800/20 border-slate-800 text-slate-600'}`}>BANKING</span>
                 <span className={`px-2 py-1 rounded text-[10px] border ${sector === 'Medical' ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' : 'bg-slate-800/20 border-slate-800 text-slate-600'}`}>MEDICAL</span>
                 <span className={`px-2 py-1 rounded text-[10px] border ${sector === 'Power Grid' ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' : 'bg-slate-800/20 border-slate-800 text-slate-600'}`}>POWER_GRID</span>
              </div>
            </div>
            
            <div className="flex-1 overflow-auto custom-scrollbar">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead className="bg-[#0F1117] text-[10px] text-slate-500 uppercase font-black tracking-widest sticky top-0 z-10">
                  <tr>
                    <th className="px-5 py-3 border-b border-slate-800">Record ID</th>
                    <th className="px-5 py-3 border-b border-slate-800">Pattern Signature</th>
                    <th className="px-5 py-3 border-b border-slate-800 text-center">Risk Score</th>
                    <th className="px-5 py-3 border-b border-slate-800">Confidence</th>
                    <th className="px-5 py-3 border-b border-slate-800 text-right">Integrity</th>
                  </tr>
                </thead>
                <tbody className="text-[11px] font-mono">
                  {syntheticRecords.length > 0 ? (
                    syntheticRecords.map((record) => (
                      <tr key={record.id} className="border-b border-slate-800/50 hover:bg-white/[0.02] transition-colors group">
                        <td className="px-5 py-3.5 text-slate-400 font-bold">{record.id}</td>
                        <td className="px-5 py-3.5 text-slate-200">
                          <span className="text-slate-600 mr-2">/</span>
                          {record.pattern}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="flex-grow h-1.5 bg-black rounded-full overflow-hidden border border-slate-800">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${record.risk_score}%` }}
                                className={`h-full ${record.risk_score > 80 ? 'bg-red-500' : 'bg-emerald-500'}`} 
                              />
                            </div>
                            <span className="text-[10px] min-w-[24px] text-right">{record.risk_score}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] border ${
                            record.confidence === 'Critical' ? 'bg-red-500/10 border-red-500/40 text-red-400' : 
                            record.confidence === 'High' ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' : 
                            'bg-slate-800 border-slate-700 text-slate-500'
                          }`}>
                            {record.confidence}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 inline-block shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-20 text-center text-slate-700 uppercase italic">
                        {isProcessing ? "Recalculating Latent Space..." : "Protocol Standby: No Data Aggregated in Current Session"}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* INPUT CONTROLLER AREA */}
          <div className="h-[140px] shrink-0 bg-[#12141A] border border-slate-800 rounded-lg p-5 flex gap-4">
            <div className="flex-1 flex flex-col">
              <label className="text-[10px] font-bold text-slate-500 uppercase mb-3 tracking-[0.2em]">Gradient Update Buffer</label>
              <div className="flex-1 bg-black rounded border border-slate-800 flex items-center p-3 relative group">
                <span className="text-emerald-500 font-mono mr-2">$</span>
                <input 
                  type="text"
                  value={updateBuffer}
                  onChange={(e) => setUpdateBuffer(e.target.value)}
                  placeholder={isProcessing ? "CALCULATING..." : "Inject local gradients..."}
                  disabled={isProcessing || status === 'CRITICAL'}
                  className="flex-grow bg-transparent border-none font-mono text-emerald-500/90 focus:outline-none placeholder:text-slate-800 text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && processUpdate()}
                  id="update-input"
                />
                {!updateBuffer && !isProcessing && (
                  <span className="absolute right-3 text-[9px] text-slate-700 uppercase font-bold tracking-tighter pointer-events-none hidden md:block">
                    Input Malicious Values (&gt;1000) to Test Resilience
                  </span>
                )}
                {isProcessing && (
                  <div className="absolute right-3 flex gap-1">
                    <div className="w-1 h-1 bg-emerald-500 animate-bounce delay-0"></div>
                    <div className="w-1 h-1 bg-emerald-500 animate-bounce delay-75"></div>
                    <div className="w-1 h-1 bg-emerald-500 animate-bounce delay-150"></div>
                  </div>
                )}
              </div>
            </div>
            <div className="w-32 flex flex-col justify-end">
               <button 
                onClick={processUpdate}
                disabled={isProcessing || !updateBuffer.trim() || status === 'CRITICAL'}
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-bold text-xs shadow-lg shadow-emerald-900/20 uppercase tracking-widest transition-all disabled:opacity-20 active:scale-95"
                id="submit-update"
               >
                Process
               </button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER STATUS BAR */}
      <footer className="h-8 shrink-0 bg-[#0F1117] border-t border-slate-800 px-4 flex items-center justify-between text-[10px] text-slate-500 font-mono">
        <div className="flex space-x-6 items-center">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            SYSTEM: ACTIVE
          </span>
          <span>UPTIME: 342.12.04</span>
          <span className="hidden sm:inline">TOPOLOGY: NY[•] LDN[•] CHN[•]</span>
          <span>FILTER: COORDINATE-WISE MEDIAN</span>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-slate-600 hidden lg:inline tracking-tighter uppercase font-bold">Resilience Filter active • 0.02% Error Rate</span>
          <div className="flex items-center gap-1 border-l border-slate-800 pl-3">
            <Globe className="w-3 h-3 text-slate-700" />
            <span className="text-[9px] text-slate-700">NODE_B7_SECURE</span>
          </div>
        </div>
      </footer>

      {/* GLOBAL CRITICAL ALERT OVERLAY */}
      <AnimatePresence>
        {status === 'CRITICAL' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-red-950/20 backdrop-blur-[2px] pointer-events-none"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-red-600 text-white px-10 py-6 rounded-lg shadow-[0_0_50px_rgba(220,38,38,0.6)] border-2 border-white flex items-center gap-6 pointer-events-auto"
            >
              <AlertCircle className="w-12 h-12 animate-pulse" />
              <div className="font-bold">
                <p className="text-2xl uppercase italic tracking-tighter leading-none mb-1">Adversarial Poisoning Detected</p>
                <div className="h-[1px] bg-red-400 w-full mb-2"></div>
                <p className="text-[11px] text-red-100 uppercase tracking-[0.2em] font-mono">
                  RESILIENCE FILTER ENGAGED • NODE {nodeId} BLACKLISTED
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #475569; }
      `}</style>
    </div>
  );
}
