import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const AGENTS = [
  { name: 'Astra', image: 'https://media.valorant-api.com/agents/41fb69c1-4189-7b37-f117-bcaf1e96f1bf/fullportrait.png' },
  { name: 'Breach', image: 'https://media.valorant-api.com/agents/5f8d3a7f-467b-97f3-062c-13acf203c006/fullportrait.png' },
  { name: 'Brimstone', image: 'https://media.valorant-api.com/agents/9f0d8ba9-4140-b941-57d3-a7ad57c6b417/fullportrait.png' },
  { name: 'Chamber', image: 'https://media.valorant-api.com/agents/22697a3d-45bf-8dd7-4fed-84a9e28c69d7/fullportrait.png' },
  { name: 'Clove', image: 'https://media.valorant-api.com/agents/1dbf2edd-4729-0984-3115-daa5eed44993/fullportrait.png' },
  { name: 'Cypher', image: 'https://media.valorant-api.com/agents/117ed9e3-49f3-6512-3ccf-0cada7e3823b/fullportrait.png' },
  { name: 'Deadlock', image: 'https://media.valorant-api.com/agents/cc8b64c8-4b25-4ff9-6e7f-37b4da43d235/fullportrait.png' },
  { name: 'Fade', image: 'https://media.valorant-api.com/agents/dade69b4-4f5a-8528-247b-219e5a1facd6/fullportrait.png' },
  { name: 'Gekko', image: 'https://media.valorant-api.com/agents/e370fa57-4757-3604-3648-499e1f642d3f/fullportrait.png' },
  { name: 'Harbor', image: 'https://media.valorant-api.com/agents/95b78ed7-4637-86d9-7e41-71ba8c293152/fullportrait.png' },
  { name: 'Iso', image: 'https://media.valorant-api.com/agents/0e38b510-41a8-5780-6eaf-7e88f6b45cc8/fullportrait.png' },
  { name: 'Jett', image: 'https://media.valorant-api.com/agents/add6443a-41bd-e414-f6ad-e58d267f4e95/fullportrait.png' },
  { name: 'KAY/O', image: 'https://media.valorant-api.com/agents/601dbbe7-43ce-be57-2a40-4abd24953621/fullportrait.png' },
  { name: 'Killjoy', image: 'https://media.valorant-api.com/agents/1f8d3a7f-467b-97f3-062c-13acf203c006/fullportrait.png' },
  { name: 'Neon', image: 'https://media.valorant-api.com/agents/bb2a4828-46eb-8cd1-e765-15848195d751/fullportrait.png' },
  { name: 'Omen', image: 'https://media.valorant-api.com/agents/8e253930-4c05-31dd-1b6c-968525494517/fullportrait.png' },
  { name: 'Phoenix', image: 'https://media.valorant-api.com/agents/eb93336a-449b-9c1b-0a54-a891f7921d69/fullportrait.png' },
  { name: 'Raze', image: 'https://media.valorant-api.com/agents/f94c3b30-42be-e959-889c-5aa313dba261/fullportrait.png' },
  { name: 'Reyna', image: 'https://media.valorant-api.com/agents/a3bfb853-43b2-7238-a4f1-ad90e9e46bcc/fullportrait.png' },
  { name: 'Sage', image: 'https://media.valorant-api.com/agents/569fdd95-4d10-43ab-ca70-79becc718b46/fullportrait.png' },
  { name: 'Skye', image: 'https://media.valorant-api.com/agents/6f2a04ca-43e0-be17-7f36-b3908627744d/fullportrait.png' },
  { name: 'Sova', image: 'https://media.valorant-api.com/agents/320b2a48-4d9b-a075-30f1-1f93a9b638fa/fullportrait.png' },
  { name: 'Tejo', image: 'https://media.valorant-api.com/agents/7f1170a9-68c8-7bd8-33b9-6fa7c5d67114/fullportrait.png' },
  { name: 'Veto', image: 'https://media.valorant-api.com/agents/2c3d99e0-4f03-cb9a-54cf-8f8f33a2f0fe/fullportrait.png' },
  { name: 'Viper', image: 'https://media.valorant-api.com/agents/707eab51-4836-f488-046a-cda6bf494859/fullportrait.png' },
  { name: 'Vyse', image: 'https://media.valorant-api.com/agents/efba5359-4016-a1e5-7626-b1ae76895940/fullportrait.png' },
  { name: 'Waylay', image: 'https://media.valorant-api.com/agents/df1cb487-4902-002e-5c17-d28e83e78588/fullportrait.png' },
  { name: 'Yoru', image: 'https://media.valorant-api.com/agents/7f98c6e8-47e0-7f0d-f4b0-c6a0a4f6d1e5/fullportrait.png' },
];

const DEMO_CREDENTIALS = {
  email: 'agent@valorant.com',
  password: '123456',
};

function pickRandomAgent(list, previousAgentName, avoidRepeat) {
  if (!Array.isArray(list) || list.length === 0) return null;
  if (!avoidRepeat || list.length === 1 || !previousAgentName) {
    return list[Math.floor(Math.random() * list.length)];
  }
  const filteredAgents = list.filter((agent) => agent.name !== previousAgentName);
  return filteredAgents[Math.floor(Math.random() * filteredAgents.length)];
}

function validateLogin(email, password) {
  return email.trim().toLowerCase() === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password;
}

function runTests(list) {
  const randomAgent = pickRandomAgent(list, null, false);
  const blockedRepeat = pickRandomAgent(
    [
      { name: 'A', image: 'https://example.com/a.png' },
      { name: 'B', image: 'https://example.com/b.png' },
    ],
    'A',
    true
  );

  return [
    { name: 'A lista de agentes não está vazia', passed: Array.isArray(list) && list.length > 0 },
    { name: 'Todos os agentes têm nome', passed: list.every((agent) => typeof agent.name === 'string' && agent.name.trim()) },
    { name: 'Todos os agentes têm imagem PNG válida', passed: list.every((agent) => typeof agent.image === 'string' && agent.image.startsWith('https://') && agent.image.endsWith('.png')) },
    { name: 'Os nomes dos agentes são únicos', passed: new Set(list.map((agent) => agent.name)).size === list.length },
    { name: 'O sorteio retorna um agente válido', passed: randomAgent === null || list.some((agent) => agent.name === randomAgent.name) },
    { name: 'Não repetir funciona', passed: blockedRepeat?.name === 'B' },
    { name: 'Login aceita credenciais corretas', passed: validateLogin('agent@valorant.com', '123456') === true },
    { name: 'Login rejeita credenciais erradas', passed: validateLogin('x@x.com', '000') === false },
  ];
}

function playClickSound(audioContextRef) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  if (!audioContextRef.current) {
    audioContextRef.current = new AudioContextClass();
  }

  const audioContext = audioContextRef.current;
  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = 'square';
  oscillator.frequency.setValueAtTime(220, now);
  oscillator.frequency.exponentialRampToValueAtTime(120, now + 0.08);

  gainNode.gain.setValueAtTime(0.0001, now);
  gainNode.gain.exponentialRampToValueAtTime(0.08, now + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.12);
}

function AppStyles() {
  return (
    <style>{`
      * { box-sizing: border-box; }
      html, body, #root { margin: 0; min-height: 100%; font-family: Inter, Arial, sans-serif; }
      body {
        background: #0b0f16;
        color: #f5f7fb;
      }
      .app-shell {
        min-height: 100vh;
        position: relative;
        overflow: hidden;
        background:
          radial-gradient(circle at top left, rgba(255,70,85,.22), transparent 28%),
          radial-gradient(circle at bottom right, rgba(255,70,85,.12), transparent 24%),
          linear-gradient(135deg, #0b0f16 0%, #121926 45%, #0a0d14 100%);
      }
      .grid-overlay {
        position: absolute;
        inset: 0;
        opacity: .18;
        background-image:
          linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px);
        background-size: 48px 48px;
        clip-path: polygon(0 0, 100% 0, 100% 88%, 84% 100%, 0 100%);
      }
      .glow-orb {
        position: absolute;
        top: -80px;
        left: 50%;
        transform: translateX(-50%);
        width: 260px;
        height: 260px;
        border-radius: 999px;
        background: rgba(255,70,85,.18);
        filter: blur(48px);
      }
      .corner-shape, .corner-shape-2, .scan-line {
        position: absolute;
        pointer-events: none;
      }
      .corner-shape {
        top: 90px;
        left: 40px;
        width: 90px;
        height: 90px;
        border: 1px solid rgba(255,70,85,.2);
        transform: rotate(45deg);
      }
      .corner-shape-2 {
        right: 40px;
        bottom: 60px;
        width: 120px;
        height: 120px;
        border: 1px solid rgba(255,255,255,.08);
        transform: rotate(12deg);
      }
      .scan-line {
        top: 50%;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255,70,85,.22), transparent);
      }
      .page-wrap {
        position: relative;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
      }
      .panel {
        width: 100%;
        max-width: 1200px;
        border-radius: 32px;
        overflow: hidden;
        border: 1px solid rgba(255,255,255,.08);
        background: rgba(255,255,255,.04);
        backdrop-filter: blur(18px);
        box-shadow: 0 30px 80px rgba(0,0,0,.45);
      }
      .panel-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
      }
      .left-pane, .right-pane {
        padding: 36px;
      }
      .left-pane {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 24px;
      }
      .hero-pane {
        min-height: 680px;
        position: relative;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding: 18px;
        background: linear-gradient(180deg, rgba(255,70,85,.08), rgba(10,13,20,.9));
      }
      .login-pane {
        min-height: 420px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 24px;
        background: linear-gradient(180deg, rgba(255,70,85,.08), rgba(10,13,20,.85));
      }
      .eyebrow {
        color: #ff5b67;
        text-transform: uppercase;
        letter-spacing: .32em;
        font-size: 12px;
        margin: 0 0 12px;
      }
      .title {
        font-size: clamp(34px, 5vw, 72px);
        line-height: .98;
        margin: 0;
        font-weight: 900;
      }
      .subtitle {
        color: rgba(255,255,255,.72);
        line-height: 1.7;
        font-size: 18px;
        margin: 0;
      }
      .muted {
        color: rgba(255,255,255,.6);
      }
      .button-row {
        display: flex;
        gap: 14px;
        align-items: center;
        flex-wrap: wrap;
      }
      .primary-btn, .ghost-btn {
        border: 0;
        cursor: pointer;
        transition: .2s ease;
        font-weight: 700;
      }
      .primary-btn {
        background: #ff4655;
        color: white;
        padding: 16px 28px;
        border-radius: 18px;
        font-size: 18px;
        box-shadow: 0 14px 40px rgba(99, 10, 17, .45);
      }
      .primary-btn:hover { background: #ff5e6a; transform: translateY(-1px); }
      .primary-btn:disabled { opacity: .65; cursor: not-allowed; transform: none; }
      .ghost-btn {
        background: rgba(0,0,0,.26);
        color: rgba(255,255,255,.84);
        padding: 12px 16px;
        border-radius: 16px;
        border: 1px solid rgba(255,255,255,.08);
      }
      .ghost-btn:hover { background: rgba(0,0,0,.34); }
      .toggle {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 16px;
        border-radius: 16px;
        border: 1px solid rgba(255,255,255,.08);
        background: rgba(0,0,0,.24);
        color: rgba(255,255,255,.88);
      }
      .card {
        border: 1px solid rgba(255,255,255,.08);
        border-radius: 22px;
        background: rgba(0,0,0,.26);
        padding: 20px;
      }
      .agent-name {
        font-size: 46px;
        font-weight: 900;
        margin: 6px 0 0;
      }
      .small-up {
        font-size: 11px;
        letter-spacing: .24em;
        text-transform: uppercase;
        color: #ff9ba3;
      }
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;
      }
      .tiny-card {
        text-align: center;
        border-radius: 16px;
        border: 1px solid rgba(255,255,255,.08);
        background: rgba(0,0,0,.2);
        padding: 14px 10px;
        color: rgba(255,255,255,.56);
        text-transform: uppercase;
        letter-spacing: .18em;
        font-size: 12px;
      }
      .form {
        width: 100%;
        max-width: 420px;
        margin: auto;
        display: flex;
        flex-direction: column;
        gap: 18px;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .label {
        font-size: 14px;
        color: rgba(255,255,255,.74);
      }
      .input {
        width: 100%;
        padding: 16px 18px;
        border-radius: 18px;
        border: 1px solid rgba(255,255,255,.1);
        background: rgba(0,0,0,.3);
        color: white;
        outline: none;
        font-size: 16px;
      }
      .input:focus {
        border-color: rgba(255,70,85,.65);
        box-shadow: 0 0 0 3px rgba(255,70,85,.14);
      }
      .error-box {
        border: 1px solid rgba(255,70,85,.28);
        background: rgba(255,70,85,.12);
        color: #ffd2d6;
        padding: 14px 16px;
        border-radius: 18px;
        font-size: 14px;
      }
      .hero-agent {
        position: relative;
        max-height: 650px;
        width: auto;
        object-fit: contain;
        filter: drop-shadow(0 20px 50px rgba(0,0,0,.8));
      }
      .hero-overlay-shape {
        position: absolute;
        pointer-events: none;
      }
      .hero-overlay-shape.one {
        top: 26px;
        left: 26px;
        width: 90px;
        height: 90px;
        border: 1px solid rgba(255,70,85,.2);
        transform: rotate(45deg);
      }
      .hero-overlay-shape.two {
        right: 28px;
        bottom: 22px;
        width: 110px;
        height: 110px;
        border: 1px solid rgba(255,255,255,.08);
        transform: rotate(12deg);
      }
      .hero-overlay-shape.line {
        left: 0;
        right: 0;
        top: 50%;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255,70,85,.2), transparent);
      }
      .test-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .test-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        font-size: 14px;
        color: rgba(255,255,255,.82);
      }
      .test-ok { color: #55d98f; font-weight: 700; }
      .test-fail { color: #ff6f7b; font-weight: 700; }
      .header-row {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 18px;
      }
      @media (max-width: 900px) {
        .panel-grid { grid-template-columns: 1fr; }
        .hero-pane { min-height: 420px; }
        .left-pane, .right-pane { padding: 24px; }
        .stats-grid { grid-template-columns: 1fr; }
        .button-row { flex-direction: column; align-items: stretch; }
        .title { font-size: 42px; }
        .agent-name { font-size: 36px; }
        .primary-btn, .ghost-btn, .toggle { width: 100%; justify-content: center; }
      }
    `}</style>
  );
}

function BackgroundShell({ children }) {
  return (
    <div className="app-shell">
      <div className="grid-overlay" />
      <div className="glow-orb" />
      <div className="corner-shape" />
      <div className="corner-shape-2" />
      <div className="scan-line" />
      <div className="page-wrap">{children}</div>
    </div>
  );
}

function LoginScreen({ email, password, setEmail, setPassword, onSubmit, loginError }) {
  return (
    <BackgroundShell>
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="panel"
      >
        <div className="panel-grid">
          <div className="left-pane login-pane">
            <div>
              <p className="eyebrow">Valorant Access</p>
              <h1 className="title">Entre na central tática</h1>
              <p className="subtitle" style={{ marginTop: 18 }}>
                Uma tela de login no mesmo clima do site, com visual futurista, luz vermelha e cara de interface de agente selecionável.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="card">
                <p className="small-up" style={{ margin: 0 }}>Demo</p>
                <p className="muted" style={{ margin: '12px 0 4px' }}>Email: agent@valorant.com</p>
                <p className="muted" style={{ margin: 0 }}>Senha: 123456</p>
              </div>
              <div className="stats-grid">
                <div className="tiny-card">Secure</div>
                <div className="tiny-card">Access</div>
                <div className="tiny-card">Protocol</div>
              </div>
            </div>
          </div>

          <div className="right-pane" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <form onSubmit={onSubmit} className="form">
              <div>
                <p className="eyebrow" style={{ color: 'rgba(255,255,255,.45)', marginBottom: 8 }}>Login</p>
                <h2 style={{ margin: 0, fontSize: 40, fontWeight: 900 }}>Identificação do operador</h2>
              </div>

              <div className="field">
                <label className="label">Email</label>
                <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="agent@valorant.com" />
              </div>

              <div className="field">
                <label className="label">Senha</label>
                <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••" />
              </div>

              {loginError && (
                <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="error-box">
                  Credenciais inválidas. Tente o acesso demo exibido ao lado.
                </motion.div>
              )}

              <button type="submit" className="primary-btn">Entrar no sistema</button>
            </form>
          </div>
        </div>
      </motion.div>
    </BackgroundShell>
  );
}

function AgentRandomizerScreen({
  selectedAgent,
  imageFailed,
  isRolling,
  avoidRepeat,
  setAvoidRepeat,
  chooseRandomAgent,
  testResults,
  onLogout,
  setImageFailed,
}) {
  return (
    <BackgroundShell>
      <div className="panel">
        <div className="panel-grid">
          <div className="left-pane">
            <div className="header-row">
              <div>
                <p className="eyebrow">Valorant Randomizer</p>
                <h1 className="title">Sorteie um agente com estilo tático</h1>
              </div>
              <button className="ghost-btn" onClick={onLogout}>Sair</button>
            </div>

            <p className="subtitle">
              Clique no botão para disparar o sorteio, tocar um som rápido e revelar um agente em clima de lobby futurista.
            </p>

            <div className="button-row">
              <button className="primary-btn" onClick={chooseRandomAgent} disabled={isRolling}>
                {isRolling ? 'Sorteando...' : 'Sortear agente'}
              </button>

              <label className="toggle">
                <input type="checkbox" checked={avoidRepeat} onChange={(e) => setAvoidRepeat(e.target.checked)} />
                <span>Não repetir duas vezes seguidas</span>
              </label>
            </div>

            {selectedAgent && (
              <motion.div
                key={selectedAgent.name + '-card'}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.28 }}
                className="card"
              >
                <p className="muted" style={{ margin: 0 }}>Agente sorteado</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginTop: 6 }}>
                  <h2 className="agent-name">{selectedAgent.name}</h2>
                  <span className="small-up">{isRolling ? 'Travando mira...' : 'Selecionado'}</span>
                </div>
              </motion.div>
            )}

            <div className="card">
              <p className="muted" style={{ margin: '0 0 14px' }}>Checks rápidos do componente</p>
              <div className="test-list">
                {testResults.map((test) => (
                  <div key={test.name} className="test-item">
                    <span>{test.name}</span>
                    <span className={test.passed ? 'test-ok' : 'test-fail'}>{test.passed ? 'OK' : 'Falhou'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-pane">
            <div className="hero-overlay-shape one" />
            <div className="hero-overlay-shape two" />
            <div className="hero-overlay-shape line" />

            <AnimatePresence mode="wait">
              {selectedAgent && !imageFailed ? (
                <motion.img
                  key={selectedAgent.name}
                  src={selectedAgent.image}
                  alt={selectedAgent.name}
                  className="hero-agent"
                  initial={{ opacity: 0, y: 30, scale: 0.92, rotate: -2 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, y: -20, scale: 1.04 }}
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                  onError={() => setImageFailed(true)}
                />
              ) : selectedAgent ? (
                <motion.div
                  key={selectedAgent.name + '-fallback'}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ textAlign: 'center', padding: '0 24px' }}
                >
                  <p style={{ fontSize: 32, fontWeight: 800, margin: 0 }}>{selectedAgent.name}</p>
                  <p className="muted">A imagem desse agente não carregou.</p>
                </motion.div>
              ) : (
                <div className="muted">Carregando agente...</div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </BackgroundShell>
  );
}

export default function App() {
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [isRolling, setIsRolling] = useState(false);
  const [avoidRepeat, setAvoidRepeat] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const audioContextRef = useRef(null);

  const testResults = useMemo(() => runTests(AGENTS), []);

  function chooseRandomAgent() {
    if (isRolling) return;

    setIsRolling(true);
    setImageFailed(false);
    playClickSound(audioContextRef);

    const previousAgentName = selectedAgent?.name ?? null;
    const previewRuns = 8;

    for (let index = 0; index < previewRuns; index += 1) {
      window.setTimeout(() => {
        const previewAgent = AGENTS[Math.floor(Math.random() * AGENTS.length)];
        setSelectedAgent(previewAgent);
      }, index * 85);
    }

    window.setTimeout(() => {
      const nextAgent = pickRandomAgent(AGENTS, previousAgentName, avoidRepeat);
      setSelectedAgent(nextAgent);
      setIsRolling(false);
    }, previewRuns * 85 + 80);
  }

  function handleLoginSubmit(event) {
    event.preventDefault();
    const isValid = validateLogin(email, password);
    setLoginError(!isValid);
    if (isValid) {
      setIsAuthenticated(true);
      setPassword('');
    }
  }

  function handleLogout() {
    setIsAuthenticated(false);
    setLoginError(false);
    setPassword('');
  }

  useEffect(() => {
    const initialAgent = pickRandomAgent(AGENTS, null, false);
    setSelectedAgent(initialAgent);

    return () => {
      if (audioContextRef.current && typeof audioContextRef.current.close === 'function') {
        audioContextRef.current.close();
      }
    };
  }, []);

  return (
    <>
      <AppStyles />
      {!isAuthenticated ? (
        <LoginScreen
          email={email}
          password={password}
          setEmail={setEmail}
          setPassword={setPassword}
          onSubmit={handleLoginSubmit}
          loginError={loginError}
        />
      ) : (
        <AgentRandomizerScreen
          selectedAgent={selectedAgent}
          imageFailed={imageFailed}
          isRolling={isRolling}
          avoidRepeat={avoidRepeat}
          setAvoidRepeat={setAvoidRepeat}
          chooseRandomAgent={chooseRandomAgent}
          testResults={testResults}
          onLogout={handleLogout}
          setImageFailed={setImageFailed}
        />
      )}
    </>
  );
}
