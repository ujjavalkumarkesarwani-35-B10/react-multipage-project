import React, { useMemo, useState, useEffect } from "react";

const pages = [
  { key: "login", label: "Login Window", subtitle: "User login form" },
  { key: "register", label: "Registration", subtitle: "College student details" },
  { key: "toggle", label: "Toggle Control", subtitle: "Freeze / unfreeze app" },
  { key: "prime", label: "Prime Detector", subtitle: "Check prime numbers" },
  { key: "palindrome", label: "Palindrome Detector", subtitle: "Check strings" },
  { key: "darkmode", label: "Dark Mode", subtitle: "Light / dark switch" },
  { key: "counter", label: "Counter", subtitle: "Add / subtract live" },
  { key: "stopwatch", label: "Stopwatch", subtitle: "Timer with start/stop" },
  { key: "map", label: "Google Map", subtitle: "Search and view location" },
  { key: "weather", label: "Weather API", subtitle: "Live weather by city" },
];

function App() {
  const [page, setPage] = useState("home");
  const [frozen, setFrozen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");

  const theme = useMemo(() => {
    return darkMode
      ? {
          bg: "#1c1b22",
          panel: "#26252d",
          panel2: "#2f2d36",
          card: "#36333c",
          text: "#f3f1ee",
          muted: "#c0bbb4",
          border: "rgba(255,255,255,0.08)",
          button: "#7c777a",
          buttonText: "#f8f8f8",
          shadow: "rgba(0,0,0,0.28)",
        }
      : {
          bg: "#6f6c8f",
          panel: "#d8d6d8",
          panel2: "#c9bcb3",
          card: "#b6aaa0",
          text: "#1b1a1f",
          muted: "#47454e",
          border: "rgba(16,16,16,0.08)",
          button: "#7c777a",
          buttonText: "#ffffff",
          shadow: "rgba(30,30,40,0.14)",
        };
  }, [darkMode]);

  const navigate = (key) => {
    if (frozen && key !== "toggle") return;
    setPage(key);
  };

  const filteredPages = pages.filter((p) =>
    `${p.label} ${p.subtitle}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: `linear-gradient(135deg, ${theme.bg} 0%, ${theme.panel} 48%, ${theme.panel2} 100%)`,
        color: theme.text,
        overflowX: "hidden",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        html, body, #root { margin: 0; min-height: 100%; width: 100%; font-family: Inter, Segoe UI, Arial, sans-serif; overflow-x: hidden; }
        body { background: ${theme.bg}; }
        button, input, select { font: inherit; }
        .app-shell { width: 100%; max-width: 1440px; margin: 0 auto; padding: 18px 12px 28px; }
        .topbar {
          display: grid;
          grid-template-columns: 240px 1fr auto;
          gap: 14px;
          align-items: center;
          padding: 14px 16px;
          border-radius: 24px;
          background: rgba(255,255,255,0.14);
          border: 1px solid ${theme.border};
          backdrop-filter: blur(18px);
          box-shadow: 0 18px 44px ${theme.shadow};
          margin-bottom: 16px;
        }
        .brand { display: flex; flex-direction: column; gap: 4px; }
        .brand h1 { margin: 0; font-size: clamp(1.2rem, 2vw, 1.65rem); letter-spacing: 0.02em; }
        .brand small { color: ${theme.muted}; line-height: 1.45; }
        .search-wrap {
          display: flex;
          overflow: hidden;
          border-radius: 999px;
          border: 1px solid ${theme.border};
          background: rgba(255,255,255,0.2);
        }
        .search-wrap input {
          flex: 1;
          padding: 14px 16px;
          border: 0;
          outline: none;
          color: ${theme.text};
          background: transparent;
        }
        .search-wrap input::placeholder { color: ${theme.muted}; }
        .search-wrap button {
          border: 0;
          padding: 14px 18px;
          cursor: pointer;
          background: ${theme.button};
          color: ${theme.buttonText};
        }
        .status-area { display: flex; gap: 10px; flex-wrap: wrap; justify-content: flex-end; }
        .chip {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 14px;
          border-radius: 999px;
          background: rgba(255,255,255,0.18);
          border: 1px solid ${theme.border};
          color: ${theme.text};
          font-weight: 700;
          white-space: nowrap;
        }
        .nav-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 16px;
          padding: 14px 12px;
          border-radius: 20px;
          background: rgba(255,255,255,0.10);
          border: 1px solid ${theme.border};
          backdrop-filter: blur(16px);
          box-shadow: 0 14px 30px ${theme.shadow};
        }
        .nav-btn {
          border: 0;
          outline: none;
          cursor: pointer;
          padding: 12px 16px;
          min-height: 52px;
          border-radius: 16px;
          background: linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0.08));
          color: ${theme.text};
          font-weight: 700;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 10px 20px rgba(0,0,0,0.08);
          transition: transform .2s ease, box-shadow .2s ease, opacity .2s ease, background .2s ease;
        }
        .nav-btn:hover { transform: translateY(-2px) scale(1.01); }
        .nav-btn.active { background: ${theme.button}; color: ${theme.buttonText}; }
        .nav-btn:disabled { opacity: 0.42; cursor: not-allowed; transform: none !important; }
        .main-card, .page-card, .toggle-card, .dark-card {
          border-radius: 30px;
          padding: 26px;
          background: rgba(255,255,255,0.14);
          border: 1px solid ${theme.border};
          backdrop-filter: blur(18px);
          box-shadow: 0 20px 54px ${theme.shadow};
        }
        .hero { display: grid; gap: 18px; margin-bottom: 18px; }
        .hero h2 { margin: 0; font-size: clamp(1.85rem, 3vw, 3rem); line-height: 1.06; }
        .hero p { margin: 0; max-width: 880px; color: ${theme.muted}; line-height: 1.75; font-size: 1rem; }
        .button-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-top: 6px;
        }
        .feature-btn {
          position: relative;
          overflow: hidden;
          border: 0;
          cursor: pointer;
          border-radius: 22px;
          padding: 18px 16px;
          min-height: 96px;
          text-align: left;
          color: ${theme.text};
          background: linear-gradient(145deg, rgba(255,255,255,0.20), rgba(255,255,255,0.08));
          border: 1px solid ${theme.border};
          box-shadow: 0 14px 28px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.25);
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
        }
        .feature-btn::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.22) 50%, transparent 80%);
          transform: translateX(-120%);
          transition: transform .55s ease;
        }
        .feature-btn:hover {
          transform: translateY(-3px) scale(1.01);
          box-shadow: 0 20px 36px rgba(0,0,0,0.14);
        }
        .feature-btn:hover::after { transform: translateX(120%); }
        .feature-btn strong { display: block; font-size: 1.03rem; margin-bottom: 6px; }
        .feature-btn span { display: block; color: ${theme.muted}; font-size: 0.92rem; line-height: 1.45; }
        .page-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .page-head h2 { margin: 0; font-size: 1.9rem; }
        .helper { color: ${theme.muted}; margin: 6px 0 0; line-height: 1.65; }
        .ghost-btn, .primary-btn, .mini-btn, .theme-btn {
          border: 0;
          cursor: pointer;
          border-radius: 16px;
          font-weight: 700;
          transition: transform .18s ease, opacity .18s ease, box-shadow .18s ease;
        }
        .ghost-btn:hover, .primary-btn:hover, .mini-btn:hover, .theme-btn:hover { transform: translateY(-1px); }
        .ghost-btn {
          padding: 12px 16px;
          background: rgba(255,255,255,0.18);
          color: ${theme.text};
          border: 1px solid ${theme.border};
        }
        .primary-btn {
          padding: 13px 18px;
          background: ${theme.button};
          color: ${theme.buttonText};
          box-shadow: 0 12px 24px rgba(0,0,0,0.10);
        }
        .mini-btn {
          padding: 12px 16px;
          background: ${theme.card};
          color: ${theme.text};
          border: 1px solid ${theme.border};
        }
        .theme-btn {
          padding: 18px 26px;
          border-radius: 999px;
          min-width: 240px;
          min-height: 68px;
          background: ${theme.button};
          color: ${theme.buttonText};
          font-size: 1rem;
          box-shadow: 0 16px 34px rgba(0,0,0,0.16);
        }
        .form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
        .field { display: grid; gap: 8px; }
        .full { grid-column: 1 / -1; }
        label { font-weight: 700; font-size: 0.94rem; }
        input, select {
          width: 100%;
          padding: 14px 15px;
          border-radius: 14px;
          border: 1px solid ${theme.border};
          background: rgba(255,255,255,0.20);
          color: ${theme.text};
          outline: none;
        }
        input::placeholder { color: ${theme.muted}; }
        .actions { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
        .result-box {
          padding: 16px 18px;
          border-radius: 18px;
          background: rgba(255,255,255,0.12);
          border: 1px dashed ${theme.border};
          color: ${theme.text};
          line-height: 1.7;
        }
        .center-view {
          min-height: 58vh;
          display: grid;
          place-items: center;
        }
        .toggle-card, .dark-card {
          width: min(680px, 100%);
          text-align: center;
        }
        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 16px;
          border-radius: 999px;
          background: rgba(255,255,255,0.18);
          margin-bottom: 12px;
          font-weight: 700;
        }
        .toggle-card h2, .dark-card h2 { margin: 0 0 10px; font-size: clamp(1.55rem, 2.6vw, 2.2rem); }
        .toggle-card p, .dark-card p { margin: 0 0 20px; color: ${theme.muted}; line-height: 1.7; }
        .counter-wrap {
          min-height: 52vh;
          display: grid;
          place-items: center;
          gap: 18px;
        }
        .counter-value {
          font-size: clamp(3.2rem, 8vw, 5.2rem);
          font-weight: 900;
          letter-spacing: 0.03em;
        }
        .counter-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .counter-actions button { min-width: 120px; min-height: 54px; }
        .section-box {
          display: grid;
          gap: 18px;
        }
        .weather-grid {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 12px;
        }
        .weather-card {
          display: grid;
          gap: 14px;
        }
        .map-frame {
          width: 100%;
          min-height: 420px;
          border: 0;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 16px 34px rgba(0,0,0,0.12);
        }
        .stopwatch-time {
          font-size: clamp(2.6rem, 8vw, 4.8rem);
          font-weight: 900;
          letter-spacing: 0.04em;
        }
        .stopwatch-controls {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .stopwatch-controls button { min-width: 110px; }
        @media (max-width: 980px) {
          .topbar { grid-template-columns: 1fr; }
          .status-area { justify-content: flex-start; }
          .button-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .form-grid { grid-template-columns: 1fr; }
          .weather-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 620px) {
          .app-shell { padding: 12px 8px 22px; }
          .main-card, .page-card, .toggle-card, .dark-card { padding: 18px; border-radius: 22px; }
          .button-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="app-shell">
        <div className="topbar">
          <div className="brand">
            <h1>GrayNest UI</h1>
            <small>React project with unified styling and button-based screens</small>
          </div>

          <div className="search-wrap">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search pages or features"
            />
            <button onClick={() => navigate("home")}>Go</button>
          </div>

          <div className="status-area">
            <div className="chip">{darkMode ? "Dark Theme" : "Light Theme"}</div>
            <div className="chip">{frozen ? "Frozen" : "Responsive"}</div>
          </div>
        </div>

        {page !== "home" && (
          <div className="nav-row">
            {filteredPages.map((item) => (
              <button
                key={item.key}
                className={`nav-btn ${page === item.key ? "active" : ""}`}
                onClick={() => navigate(item.key)}
                disabled={frozen && item.key !== "toggle"}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        {page === "home" && (
          <section className="main-card">
            <div className="hero">
              <h2>All pages in one professional React interface</h2>
              <p>
                This home screen is designed like a clean marketplace dashboard: bold navigation, centered feature cards,
                soft shadows, and a polished ethereal gray palette. Use the buttons below to open each functionality page.
              </p>
            </div>

            <div className="button-grid">
              {pages.map((item) => (
                <button
                  key={item.key}
                  className="feature-btn"
                  onClick={() => navigate(item.key)}
                  disabled={frozen && item.key !== "toggle"}
                >
                  <strong>{item.label}</strong>
                  <span>{item.subtitle}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {page === "login" && <LoginPage theme={theme} go={navigate} frozen={frozen} />}
        {page === "register" && <RegistrationPage theme={theme} go={navigate} frozen={frozen} />}
        {page === "toggle" && <TogglePage theme={theme} go={navigate} frozen={frozen} setFrozen={setFrozen} />}
        {page === "prime" && <PrimePage theme={theme} go={navigate} frozen={frozen} />}
        {page === "palindrome" && <PalindromePage theme={theme} go={navigate} frozen={frozen} />}
        {page === "darkmode" && <DarkModePage theme={theme} go={navigate} frozen={frozen} darkMode={darkMode} setDarkMode={setDarkMode} />}
        {page === "counter" && <CounterPage theme={theme} go={navigate} frozen={frozen} />}
        {page === "stopwatch" && <StopwatchPage theme={theme} go={navigate} frozen={frozen} />}
        {page === "map" && <MapPage theme={theme} go={navigate} frozen={frozen} />}
        {page === "weather" && <WeatherPage theme={theme} go={navigate} frozen={frozen} />}
      </div>
    </div>
  );
}

function PageShell({ title, subtitle, theme, go, frozen, children }) {
  return (
    <section className="page-card">
      <div className="page-head">
        <div>
          <h2>{title}</h2>
          <p className="helper">{subtitle}</p>
        </div>
        <button className="ghost-btn" onClick={() => go("home")} style={{ color: theme.text }}>
          Back to Home
        </button>
      </div>
      {frozen && <div className="result-box">Frozen mode is active. Open Toggle Control to enable the other screens again.</div>}
      {children}
    </section>
  );
}

function LoginPage({ theme, go, frozen }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (frozen) return;
    if (!user.trim() || !pass.trim()) {
      setMessage("Please enter both username and password.");
      return;
    }
    setMessage(`Login successful. Welcome, ${user}!`);
    setUser("");
    setPass("");
  };

  return (
    <PageShell title="Login Window" subtitle="Front-end login page with success message after submission." theme={theme} go={go} frozen={frozen}>
      <form className="form-grid" onSubmit={submit}>
        <div className="field full">
          <label>Username / Email</label>
          <input value={user} onChange={(e) => setUser(e.target.value)} placeholder="Enter username or email" />
        </div>
        <div className="field full">
          <label>Password</label>
          <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Enter password" />
        </div>
        <div className="field full actions">
          <button className="primary-btn" type="submit" disabled={frozen}>Login</button>
          <button className="ghost-btn" type="button" onClick={() => go("home")}>Cancel</button>
        </div>
        {message && <div className="field full"><div className="result-box">{message}</div></div>}
      </form>
    </PageShell>
  );
}

function RegistrationPage({ theme, go, frozen }) {
  const [form, setForm] = useState({ name: "", roll: "", branch: "", year: "", email: "", phone: "" });
  const [message, setMessage] = useState("");

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const submit = (e) => {
    e.preventDefault();
    if (frozen) return;
    if (Object.values(form).some((v) => !String(v).trim())) {
      setMessage("Please fill all the fields.");
      return;
    }
    setMessage(`Registration successful for ${form.name}.`);
    setForm({ name: "", roll: "", branch: "", year: "", email: "", phone: "" });
  };

  return (
    <PageShell title="Registration Window" subtitle="College student registration with basic details only." theme={theme} go={go} frozen={frozen}>
      <form className="form-grid" onSubmit={submit}>
        <div className="field"><label>Student Name</label><input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Full name" /></div>
        <div className="field"><label>Roll Number</label><input value={form.roll} onChange={(e) => update("roll", e.target.value)} placeholder="Roll number" /></div>
        <div className="field"><label>Branch</label><input value={form.branch} onChange={(e) => update("branch", e.target.value)} placeholder="Branch" /></div>
        <div className="field"><label>Year</label><select value={form.year} onChange={(e) => update("year", e.target.value)}><option value="">Select year</option><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option></select></div>
        <div className="field"><label>Email</label><input value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="Email address" /></div>
        <div className="field"><label>Phone</label><input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="Phone number" /></div>
        <div className="field full actions">
          <button className="primary-btn" type="submit" disabled={frozen}>Register</button>
          <button className="ghost-btn" type="button" onClick={() => go("home")}>Cancel</button>
        </div>
        {message && <div className="field full"><div className="result-box">{message}</div></div>}
      </form>
    </PageShell>
  );
}

function TogglePage({ theme, go, frozen, setFrozen }) {
  return (
    <div className="center-view">
      <div className="toggle-card">
        <div className="status-pill">Status: {frozen ? "Frozen" : "Responsive"}</div>
        <h2>Toggle Control</h2>
        <p>Use this button to freeze or unfreeze all other pages and buttons in the app.</p>
        <button className="theme-btn" onClick={() => setFrozen((prev) => !prev)}>
          {frozen ? "Unfreeze Website" : "Freeze Website"}
        </button>
        <div style={{ height: 14 }} />
        <button className="ghost-btn" onClick={() => go("home")} style={{ color: theme.text }}>Back to Home</button>
      </div>
    </div>
  );
}

function PrimePage({ theme, go, frozen }) {
  const [value, setValue] = useState("");
  const [result, setResult] = useState("");

  const check = (e) => {
    e.preventDefault();
    if (frozen) return;
    const n = Number(value);
    if (!Number.isInteger(n) || n < 2) {
      setResult("Please enter a valid whole number greater than 1.");
      return;
    }
    let prime = true;
    for (let i = 2; i * i <= n; i++) {
      if (n % i === 0) {
        prime = false;
        break;
      }
    }
    setResult(prime ? `${n} is a prime number.` : `${n} is not a prime number.`);
  };

  return (
    <PageShell title="Prime Number Detector" subtitle="Enter a number and check whether it is prime or not." theme={theme} go={go} frozen={frozen}>
      <form className="form-grid" onSubmit={check}>
        <div className="field full"><label>Enter a number</label><input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Example: 17" /></div>
        <div className="field full actions"><button className="primary-btn" type="submit" disabled={frozen}>Check Prime</button></div>
        {result && <div className="field full"><div className="result-box">{result}</div></div>}
      </form>
    </PageShell>
  );
}

function PalindromePage({ theme, go, frozen }) {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const check = (e) => {
    e.preventDefault();
    if (frozen) return;
    const cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!cleaned) {
      setResult("Please enter a valid word or alphanumeric string.");
      return;
    }
    const reversed = cleaned.split("").reverse().join("");
    setResult(cleaned === reversed ? "The entered string is a palindrome." : "The entered string is not a palindrome.");
  };

  return (
    <PageShell title="Palindrome String Detector" subtitle="Works for words and alphanumeric strings." theme={theme} go={go} frozen={frozen}>
      <form className="form-grid" onSubmit={check}>
        <div className="field full"><label>Enter a string</label><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Example: madam or A1B2B1A" /></div>
        <div className="field full actions"><button className="primary-btn" type="submit" disabled={frozen}>Check Palindrome</button></div>
        {result && <div className="field full"><div className="result-box">{result}</div></div>}
      </form>
    </PageShell>
  );
}

function DarkModePage({ theme, go, frozen, darkMode, setDarkMode }) {
  return (
    <div className="center-view">
      <div className="dark-card">
        <h2>Dark Mode Button</h2>
        <p>Switch the entire app between light and dark mode from the center button below.</p>
        <button className="theme-btn" onClick={() => setDarkMode((prev) => !prev)}>
          {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        </button>
        <div style={{ height: 14 }} />
        <button className="ghost-btn" onClick={() => go("home")} style={{ color: theme.text }}>Back to Home</button>
        {frozen && <div className="result-box" style={{ marginTop: 16 }}>Frozen mode is active, but theme switching remains available here.</div>}
      </div>
    </div>
  );
}

function CounterPage({ theme, go, frozen }) {
  const [count, setCount] = useState(0);
  return (
    <PageShell title="Counter" subtitle="Add and subtract values in real time." theme={theme} go={go} frozen={frozen}>
      <div className="counter-wrap">
        <div className="counter-value">{count}</div>
        <div className="counter-actions">
          <button className="primary-btn" onClick={() => !frozen && setCount((prev) => prev + 1)}>+ Add</button>
          <button className="ghost-btn" onClick={() => !frozen && setCount((prev) => prev - 1)}>− Subtract</button>
          <button className="mini-btn" onClick={() => !frozen && setCount(0)}>Reset</button>
        </div>
      </div>
    </PageShell>
  );
}

function StopwatchPage({ theme, go, frozen }) {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setElapsed((prev) => prev + 10), 10);
    return () => clearInterval(id);
  }, [running]);

  const minutes = String(Math.floor(elapsed / 60000)).padStart(2, "0");
  const seconds = String(Math.floor((elapsed % 60000) / 1000)).padStart(2, "0");
  const centis = String(Math.floor((elapsed % 1000) / 10)).padStart(2, "0");

  return (
    <PageShell title="Stopwatch" subtitle="Start, stop, and reset the timer in real time." theme={theme} go={go} frozen={frozen}>
      <div className="center-view" style={{ minHeight: "44vh" }}>
        <div className="toggle-card">
          <div className="status-pill">Live Stopwatch</div>
          <div className="stopwatch-time">{minutes}:{seconds}:{centis}</div>
          <p style={{ marginTop: 12 }}>Track elapsed time with smooth real-time updates.</p>
          <div className="stopwatch-controls">
            <button className="primary-btn" onClick={() => !frozen && setRunning(true)} disabled={frozen}>Start</button>
            <button className="ghost-btn" onClick={() => !frozen && setRunning(false)} disabled={frozen}>Stop</button>
            <button className="mini-btn" onClick={() => !frozen && setElapsed(0)} disabled={frozen}>Reset</button>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function MapPage({ theme, go, frozen }) {
  const [location, setLocation] = useState("Prayagraj, India");
  const query = encodeURIComponent(location || "Prayagraj, India");
  const src = `https://www.google.com/maps?q=${query}&output=embed`;

  return (
    <PageShell title="Google Map" subtitle="Search a location and view it inside an embedded Google Map." theme={theme} go={go} frozen={frozen}>
      <div className="section-box">
        <div className="field full">
          <label>Location</label>
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Enter city, place, or address" />
        </div>
        <iframe title="Google Map" className="map-frame" src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </PageShell>
  );
}

function WeatherPage({ theme, go, frozen }) {
  const [city, setCity] = useState("Prayagraj");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (e) => {
  e.preventDefault();
  if (frozen) return;

  try {
    const res = await fetch(`https://wttr.in/${city}?format=j1`);
    const data = await res.json();

    setWeather({
      temp: data.current_condition[0].temp_C,
      desc: data.current_condition[0].weatherDesc[0].value,
      humidity: data.current_condition[0].humidity,
      wind: data.current_condition[0].windspeedKmph
    });

  } catch (err) {
    setError("Unable to fetch weather");
  }
};

  return (
    <PageShell title="Weather API" subtitle="Fetch live weather data for any city using OpenWeatherMap." theme={theme} go={go} frozen={frozen}>
      <form className="weather-card" onSubmit={fetchWeather}>
        <div className="weather-grid">
          <div className="field">
            <label>City</label>
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Enter city name" />
          </div>
          <div className="field" style={{ alignSelf: "end" }}>
            <button className="primary-btn" type="submit" disabled={frozen || loading}>
              {loading ? "Fetching..." : "Get Weather"}
            </button>
          </div>
        </div>

        {error && <div className="result-box">{error}</div>}

        {weather && (
          <div className="result-box">
            <strong>{city}</strong><br/>
            🌡 Temperature: {weather.temp}°C <br/>
            🌥 Condition: {weather.desc} <br/>
            💧 Humidity: {weather.humidity}% <br/>
            🌬 Wind: {weather.wind} km/h
          </div>
        )}
      </form>
    </PageShell>
  );
}

export default App;
