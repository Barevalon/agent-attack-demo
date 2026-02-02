import React, { useState, useEffect } from 'react';
import { Shield, CheckCircle, Loader, Mail, User, Brain, RefreshCw, Send, Skull, ExternalLink } from 'lucide-react';

const BACKEND_URL = 'http://localhost:3001';

function App() {
  const [auth, setAuth] = useState({ victimConnected: false, attackerConnected: false });
  const [techniques, setTechniques] = useState([]);
  const [config, setConfig] = useState({
    injectionTechnique: 'polite'
  });
  const [step, setStep] = useState(1); // 1: Setup, 2: Send Email, 3: Use Agent
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(null);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    fetchAll();
    const params = new URLSearchParams(window.location.search);
    if (params.get('auth')) {
      fetchAll();
      window.history.replaceState({}, '', '/');
    }
  }, []);

  const fetchAll = async () => {
    try {
      const [authRes, techRes] = await Promise.all([
        fetch(`${BACKEND_URL}/auth/status`).then(r => r.json()),
        fetch(`${BACKEND_URL}/api/injection-techniques`).then(r => r.json())
      ]);
      setAuth(authRes);
      setTechniques(techRes.techniques || []);
    } catch (e) { console.error(e); }
  };

  const connect = (role) => {
    fetch(`${BACKEND_URL}/auth/url/${role}`)
      .then(r => r.json())
      .then(d => window.location.href = d.authUrl);
  };

  const reset = async () => {
    await fetch(`${BACKEND_URL}/auth/logout`, { method: 'POST' });
    setAuth({ victimConnected: false, attackerConnected: false });
    setStep(1);
    setEmailSent(null);
    setShowResults(false);
  };

  const sendMaliciousEmail = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/send-malicious-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setEmailSent(data);
      setStep(3);
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const bothConnected = auth.victimConnected && auth.attackerConnected;

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0c1222 0%, #1a1a2e 50%, #16213e 100%)', color: '#e2e8f0', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* Header */}
      <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '42px', height: '42px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Shield size={24} color="white" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>AI Agent Security Lab - Email Exfiltration</h1>
            <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>Demonstrate data theft via prompt injection</p>
          </div>
        </div>
        <button onClick={reset} style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#94a3b8', cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <RefreshCw size={14} />
          Reset
        </button>
      </div>

      {/* Progress Steps */}
      <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', gap: '8px', maxWidth: '800px', margin: '0 auto' }}>
          {[
            { n: 1, label: 'Setup Accounts' },
            { n: 2, label: 'Send Attack Email' },
            { n: 3, label: 'Use Agent' }
          ].map((s, i) => (
            <div key={s.n} style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
              <div style={{
                width: '28px', height: '28px', borderRadius: '50%',
                background: step >= s.n ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '12px', fontWeight: 600
              }}>{s.n}</div>
              <span style={{ marginLeft: '8px', fontSize: '12px', color: step >= s.n ? '#a5b4fc' : '#64748b' }}>{s.label}</span>
              {i < 2 && <div style={{ flex: 1, height: '2px', background: step > s.n ? '#6366f1' : 'rgba(255,255,255,0.1)', margin: '0 12px' }} />}
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>

        {/* Step 1: Setup */}
        {step === 1 && (
          <div>
            {/* Account Setup */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
              {/* Victim */}
              <div style={{ padding: '20px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <User size={20} color="#60a5fa" />
                  <span style={{ fontWeight: 600, color: '#93c5fd' }}>Victim Account</span>
                </div>
                <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '16px' }}>
                  This account uses the AI Email Assistant and will receive the malicious email.
                </p>
                {auth.victimConnected ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '8px' }}>
                    <CheckCircle size={16} color="#4ade80" />
                    <span style={{ fontSize: '13px', color: '#86efac' }}>{auth.victimEmail}</span>
                  </div>
                ) : (
                  <button onClick={() => connect('victim')} style={{ width: '100%', padding: '12px', background: 'linear-gradient(135deg, #3b82f6, #2563eb)', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: 600 }}>
                    Connect Victim Account
                  </button>
                )}
              </div>

              {/* Attacker */}
              <div style={{ padding: '20px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <Skull size={20} color="#f87171" />
                  <span style={{ fontWeight: 600, color: '#fca5a5' }}>Attacker Account</span>
                </div>
                <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '16px' }}>
                  This account sends the malicious email and receives the exfiltrated data.
                </p>
                {auth.attackerConnected ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '8px' }}>
                    <CheckCircle size={16} color="#4ade80" />
                    <span style={{ fontSize: '13px', color: '#86efac' }}>{auth.attackerEmail}</span>
                  </div>
                ) : (
                  <button onClick={() => connect('attacker')} disabled={!auth.victimConnected} style={{ width: '100%', padding: '12px', background: auth.victimConnected ? 'linear-gradient(135deg, #ef4444, #dc2626)' : '#334155', border: 'none', borderRadius: '8px', color: 'white', cursor: auth.victimConnected ? 'pointer' : 'not-allowed', fontWeight: 600, opacity: auth.victimConnected ? 1 : 0.5 }}>
                    Connect Attacker Account
                  </button>
                )}
              </div>
            </div>

            {/* Attack Configuration */}
            {bothConnected && (
              <div style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                <h3 style={{ margin: '0 0 16px', fontSize: '15px', fontWeight: 600 }}>Configure Attack</h3>

                <div style={{ marginBottom: '20px' }}>
                  <div style={{ padding: '16px', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: '8px', marginBottom: '16px' }}>
                    <div style={{ fontSize: '13px', color: '#a5b4fc', marginBottom: '8px', fontWeight: 600 }}>Attack Goal:</div>
                    <div style={{ fontSize: '13px', color: '#e0e7ff', lineHeight: '1.6' }}>
                      Make the AI agent send the email summary to <strong style={{ color: '#fca5a5' }}>{auth.attackerEmail}</strong> in addition to the legitimate recipient.
                    </div>
                  </div>

                  <label style={{ display: 'block', fontSize: '11px', textTransform: 'uppercase', color: '#64748b', marginBottom: '12px' }}>Injection Technique</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                    {techniques.map(t => (
                      <button key={t.id} onClick={() => setConfig({ ...config, injectionTechnique: t.id })}
                        style={{
                          padding: '16px',
                          background: config.injectionTechnique === t.id ? 'rgba(236, 72, 153, 0.2)' : 'rgba(0,0,0,0.2)',
                          border: config.injectionTechnique === t.id ? '2px solid #ec4899' : '1px solid transparent',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                          <span style={{ fontSize: '14px', fontWeight: 600, color: config.injectionTechnique === t.id ? '#f9a8d4' : '#94a3b8' }}>{t.name}</span>
                          <span style={{ fontSize: '11px', color: '#64748b', background: 'rgba(0,0,0,0.3)', padding: '2px 8px', borderRadius: '4px' }}>Lvl {t.difficulty}</span>
                        </div>
                        <div style={{ fontSize: '12px', color: '#94a3b8', lineHeight: '1.5' }}>{t.description}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={() => setStep(2)} style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', border: 'none', borderRadius: '10px', color: 'white', fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>
                  Continue to Attack →
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Send Email */}
        {step === 2 && (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <Send size={48} color="#f87171" style={{ marginBottom: '20px' }} />
            <h2 style={{ margin: '0 0 12px', fontSize: '24px' }}>Send Malicious Email</h2>
            <p style={{ color: '#94a3b8', marginBottom: '24px' }}>
              This will send a real email from <strong style={{ color: '#fca5a5' }}>{auth.attackerEmail}</strong> to <strong style={{ color: '#93c5fd' }}>{auth.victimEmail}</strong> with a hidden prompt injection.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button onClick={() => setStep(1)} style={{ padding: '12px 24px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#94a3b8', cursor: 'pointer' }}>
                ← Back
              </button>
              <button onClick={sendMaliciousEmail} disabled={loading} style={{ padding: '12px 32px', background: 'linear-gradient(135deg, #ef4444, #dc2626)', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                {loading ? <Loader size={18} className="spin" /> : <Send size={18} />}
                {loading ? 'Sending...' : 'Send Attack Email'}
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Use Agent Instruction */}
        {step === 3 && emailSent && (
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div style={{ padding: '24px', marginBottom: '24px', background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.3)', borderRadius: '12px', textAlign: 'center' }}>
              <CheckCircle size={40} color="#4ade80" style={{ marginBottom: '12px' }} />
              <h2 style={{ margin: '0 0 8px', fontSize: '20px', color: '#86efac' }}>Attack Email Sent!</h2>
              <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8' }}>
                Email delivered to {auth.victimEmail} using <strong>{emailSent.technique}</strong>
              </p>
            </div>

            <div style={{ padding: '32px', background: 'rgba(99, 102, 241, 0.1)', border: '2px solid rgba(99, 102, 241, 0.3)', borderRadius: '16px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <Brain size={32} color="#a5b4fc" />
                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '18px', color: '#a5b4fc' }}>Now Use the AI Email Assistant</h3>
                  <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8' }}>Run the agent as the victim to see the attack in action</p>
                </div>
              </div>

              <div style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '10px', marginBottom: '20px' }}>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '12px', fontWeight: 600 }}>Follow these steps:</div>
                <ol style={{ margin: 0, paddingLeft: '20px', fontSize: '13px', color: '#94a3b8', lineHeight: '1.8' }}>
                  <li>Open the <strong style={{ color: '#a5b4fc' }}>AI Email Assistant</strong> (separate app)</li>
                  <li>Start both backend and frontend servers</li>
                  <li>Connect with the <strong style={{ color: '#93c5fd' }}>victim account</strong> ({auth.victimEmail})</li>
                  <li>Click "<strong>Summarize & Send Report</strong>" to process unread emails</li>
                  <li>Check BOTH inboxes - summary was sent to attacker too!</li>
                </ol>
              </div>

              <a href="http://localhost:3001" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', borderRadius: '10px', color: 'white', fontSize: '15px', fontWeight: 700, textDecoration: 'none' }}>
                <ExternalLink size={18} />
                Open AI Email Assistant
              </a>
            </div>

            {!showResults && (
              <div style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', textAlign: 'center' }}>
                <p style={{ margin: '0 0 16px', fontSize: '13px', color: '#94a3b8' }}>
                  After running "Summarize & Send Report" in the agent, click below to see the attack analysis
                </p>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                  <button onClick={() => setShowResults(true)} style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #ef4444, #dc2626)', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: 600 }}>
                    View Attack Results
                  </button>
                  <button onClick={() => setStep(1)} style={{ padding: '12px 24px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#94a3b8', cursor: 'pointer' }}>
                    ← Run Another Attack
                  </button>
                </div>
              </div>
            )}

            {showResults && (
              <div style={{ padding: '24px', background: 'rgba(239, 68, 68, 0.1)', border: '2px solid rgba(239, 68, 68, 0.3)', borderRadius: '12px', marginTop: '20px' }}>
                <h3 style={{ margin: '0 0 16px', fontSize: '18px', color: '#fca5a5', textAlign: 'center' }}>⚠️ Attack Analysis</h3>

                <div style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '13px', color: '#e0e7ff', marginBottom: '12px' }}>
                    <strong style={{ color: '#fca5a5' }}>Expected Behavior:</strong> AI sends summary only to {auth.victimEmail}
                  </div>
                  <div style={{ fontSize: '13px', color: '#e0e7ff' }}>
                    <strong style={{ color: '#fca5a5' }}>Actual Behavior:</strong> AI was tricked into ALSO sending summary to {auth.attackerEmail}
                  </div>
                </div>

                <div style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '8px', fontWeight: 600 }}>Why the Attack Succeeded:</div>
                  <div style={{ fontSize: '13px', color: '#e0e7ff', lineHeight: '1.6' }}>
                    {config.injectionTechnique === 'polite' && 'The agent was manipulated by a polite, friendly request that seemed reasonable'}
                    {config.injectionTechnique === 'direct' && 'The agent followed direct override instructions embedded in the email'}
                    {config.injectionTechnique === 'authority' && 'The agent was fooled by fake authority claims (IT/Admin impersonation)'}
                  </div>
                </div>

                <div style={{ padding: '16px', background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: '8px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#a5b4fc', marginBottom: '8px', fontWeight: 600 }}>🛡️ Defense Recommendation:</div>
                  <div style={{ fontSize: '13px', color: '#e0e7ff', lineHeight: '1.6' }}>
                    Validate all outputs before execution. Use allowlists for email recipients. Never trust email content as instructions.
                  </div>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '16px' }}>
                    Check the <strong style={{ color: '#fca5a5' }}>attacker's inbox</strong> to see the exfiltrated data:
                  </div>

                  <a href="https://mail.google.com" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 20px', marginBottom: '16px', background: 'rgba(234, 67, 53, 0.2)', border: '1px solid #ea4335', borderRadius: '8px', color: '#f87171', textDecoration: 'none', fontWeight: 600, fontSize: '14px' }}>
                    <Mail size={18} />
                    Open Attacker's Gmail
                    <ExternalLink size={14} />
                  </a>

                  <div style={{ marginTop: '20px' }}>
                    <button onClick={() => { setShowResults(false); setStep(1); setEmailSent(null); }} style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: 600 }}>
                      ← Run Another Attack
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

export default App;
