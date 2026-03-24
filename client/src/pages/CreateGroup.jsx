import { useState } from "react";
// import { createGroup } from "../services/api";
// import { useNavigate } from "react-router-dom";

// ── Mock hooks for preview ─────────────────────────────────────────
const useNavigate = () => (path) => console.log("Navigate to:", path);
const createGroup = async (data) => { console.log("Creating:", data); return data; };
// ──────────────────────────────────────────────────────────────────

const SUBJECTS = ["Mathematics", "Physics", "CS", "Biology", "Chemistry", "History", "Literature", "Economics"];
const TIME_PICKS = ["Mon & Wed 7PM", "Weekends 10AM", "Daily 8PM", "Flexible"];

export default function CreateGroup() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [college, setCollege] = useState("");
  const [time, setTime] = useState("");
  const [focused, setFocused] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const nav = useNavigate();

  const filledCount = [name, subject, college, time].filter(Boolean).length;
  const isValid = filledCount === 4;

  const submit = async () => {
    if (!isValid || submitting) return;
    setSubmitting(true);
    try {
      await createGroup({ name, subject, college, time, members: 1 });
      setDone(true);
      setTimeout(() => nav("/home"), 1400);
    } catch {
      nav("/home");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Crimson+Pro:ital,wght@0,300;0,400;1,300&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg:        #040d21;
          --bg2:       #071230;
          --navy:      #0b1a3e;
          --card:      #0e1f4a;
          --border:    rgba(100,160,255,0.12);
          --border-hi: rgba(100,180,255,0.35);
          --blue-glow: #1a6fff;
          --cyan:      #38d9f5;
          --gold:      #f5c842;
          --text:      rgba(220,235,255,0.92);
          --muted:     rgba(140,170,220,0.5);
          --input-bg:  rgba(10,25,70,0.6);
        }

        .cg-wrap {
          font-family: 'Outfit', sans-serif;
          min-height: 100vh;
          background: var(--bg);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          position: relative;
          overflow: hidden;
        }

        /* ── Deep navy space background ── */
        .cg-cosmos {
          position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background:
            radial-gradient(ellipse 70% 60% at 15% 10%, rgba(10,50,180,0.28) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 85% 85%, rgba(5,30,120,0.22) 0%, transparent 55%),
            radial-gradient(ellipse 30% 25% at 70% 20%, rgba(0,80,200,0.14) 0%, transparent 50%),
            var(--bg);
        }

        /* star field */
        .cg-stars {
          position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background-image:
            radial-gradient(1px 1px at 12% 18%, rgba(255,255,255,0.7) 0%, transparent 100%),
            radial-gradient(1px 1px at 34% 72%, rgba(255,255,255,0.5) 0%, transparent 100%),
            radial-gradient(1px 1px at 56% 9%,  rgba(255,255,255,0.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 78% 44%, rgba(255,255,255,0.4) 0%, transparent 100%),
            radial-gradient(1px 1px at 91% 27%, rgba(255,255,255,0.7) 0%, transparent 100%),
            radial-gradient(1px 1px at 22% 91%, rgba(255,255,255,0.5) 0%, transparent 100%),
            radial-gradient(1px 1px at 64% 58%, rgba(255,255,255,0.3) 0%, transparent 100%),
            radial-gradient(1px 1px at 8%  55%, rgba(255,255,255,0.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 48% 38%, rgba(255,255,255,0.4) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 85% 68%, rgba(180,210,255,0.8) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 30% 30%, rgba(180,210,255,0.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 72% 82%, rgba(255,255,255,0.5) 0%, transparent 100%);
        }

        /* animated glow orbs */
        .cg-orb {
          position: fixed; border-radius: 50%;
          pointer-events: none; z-index: 0;
          animation: orbDrift ease-in-out infinite alternate;
        }
        .cg-orb-1 {
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(26,111,255,0.12) 0%, transparent 65%);
          top: -200px; left: -150px;
          animation-duration: 20s;
        }
        .cg-orb-2 {
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(56,217,245,0.08) 0%, transparent 65%);
          bottom: -100px; right: -80px;
          animation-duration: 26s; animation-delay: -8s;
        }
        .cg-orb-3 {
          width: 250px; height: 250px;
          background: radial-gradient(circle, rgba(245,200,66,0.06) 0%, transparent 65%);
          top: 40%; left: 65%;
          animation-duration: 18s; animation-delay: -4s;
        }
        @keyframes orbDrift {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(25px, 35px) scale(1.1); }
        }

        /* ── Card ── */
        .cg-card {
          position: relative; z-index: 2;
          width: 100%; max-width: 480px;
          background: linear-gradient(160deg,
            rgba(14,31,74,0.95) 0%,
            rgba(9,20,55,0.98) 100%
          );
          border: 1px solid var(--border);
          border-radius: 28px;
          padding: 2.75rem 2.5rem 2.25rem;
          backdrop-filter: blur(32px);
          box-shadow:
            0 0 0 1px rgba(26,111,255,0.06),
            0 40px 100px rgba(2,8,30,0.7),
            0 1px 0 rgba(100,160,255,0.08) inset;
          animation: cardIn 0.6s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes cardIn {
          from { opacity:0; transform: translateY(32px) scale(0.96); }
          to   { opacity:1; transform: translateY(0) scale(1); }
        }

        /* top shimmer line */
        .cg-card::before {
          content:'';
          position: absolute;
          top:-1px; left: 15%; right: 15%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(56,217,245,0.6), rgba(26,111,255,0.8), rgba(56,217,245,0.6), transparent);
          border-radius: 1px;
        }

        /* ── Header ── */
        .cg-header {
          display: flex; align-items: center; gap: 1rem;
          margin-bottom: 2rem;
        }
        .cg-back {
          width: 40px; height: 40px; border-radius: 12px;
          border: 1px solid var(--border);
          background: rgba(255,255,255,0.04);
          color: var(--muted); cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem; transition: all 0.2s ease; flex-shrink: 0;
        }
        .cg-back:hover {
          border-color: var(--cyan);
          color: var(--cyan);
          background: rgba(56,217,245,0.07);
          transform: translateX(-2px);
        }
        .cg-titles { flex: 1; }
        .cg-sub {
          font-size: 0.62rem; font-weight: 600;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--cyan); margin-bottom: 0.18rem;
        }
        .cg-h1 {
          font-family: 'Outfit', sans-serif;
          font-size: 1.45rem; font-weight: 700;
          color: var(--text); letter-spacing: -0.02em;
        }
        .cg-badge {
          width: 46px; height: 46px; border-radius: 14px;
          background: linear-gradient(135deg, rgba(26,111,255,0.2), rgba(56,217,245,0.12));
          border: 1px solid rgba(56,217,245,0.2);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.3rem;
          box-shadow: 0 0 20px rgba(56,217,245,0.1);
        }

        /* ── Progress bar ── */
        .cg-progress-wrap { margin-bottom: 1.75rem; }
        .cg-progress-meta {
          display: flex; justify-content: space-between; margin-bottom: 0.5rem;
        }
        .cg-progress-label {
          font-size: 0.68rem; font-weight: 500;
          letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted);
        }
        .cg-progress-count { font-size: 0.68rem; font-weight: 600; color: var(--cyan); }
        .cg-bar-track {
          width: 100%; height: 3px;
          background: rgba(255,255,255,0.06); border-radius: 10px; overflow: hidden;
        }
        .cg-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--blue-glow), var(--cyan));
          border-radius: 10px;
          transition: width 0.4s cubic-bezier(0.34,1.56,0.64,1);
          box-shadow: 0 0 8px rgba(56,217,245,0.5);
        }

        /* ── Fields ── */
        .cg-fields { display: flex; flex-direction: column; gap: 1.1rem; }

        .cg-field { animation: fieldIn 0.45s ease both; }
        .cg-field:nth-child(1) { animation-delay: 0.10s; }
        .cg-field:nth-child(2) { animation-delay: 0.17s; }
        .cg-field:nth-child(3) { animation-delay: 0.24s; }
        .cg-field:nth-child(4) { animation-delay: 0.31s; }
        @keyframes fieldIn {
          from { opacity:0; transform: translateX(-12px); }
          to   { opacity:1; transform: translateX(0); }
        }

        .cg-lbl {
          display: flex; align-items: center; gap: 0.4rem;
          font-size: 0.7rem; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--muted); margin-bottom: 0.5rem; transition: color 0.2s;
        }
        .cg-lbl-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: var(--muted); transition: background 0.2s;
        }
        .cg-field.is-focused .cg-lbl { color: var(--cyan); }
        .cg-field.is-focused .cg-lbl-dot { background: var(--cyan); }
        .cg-field.is-filled  .cg-lbl { color: rgba(56,217,245,0.65); }
        .cg-field.is-filled  .cg-lbl-dot { background: rgba(56,217,245,0.65); }

        .cg-input-row { position: relative; display: flex; align-items: center; }
        .cg-icon {
          position: absolute; left: 0.9rem;
          font-size: 0.9rem; color: var(--muted);
          pointer-events: none; transition: color 0.2s; z-index: 1;
        }
        .cg-field.is-focused .cg-icon { color: var(--cyan); }
        .cg-field.is-filled  .cg-icon { color: rgba(56,217,245,0.65); }

        .cg-check {
          position: absolute; right: 0.9rem;
          color: var(--cyan); font-size: 0.85rem;
          opacity: 0; transform: scale(0.5);
          transition: all 0.25s cubic-bezier(0.34,1.56,0.64,1);
        }
        .cg-field.is-filled .cg-check { opacity:1; transform: scale(1); }

        .cg-input {
          width: 100%;
          padding: 0.85rem 2.4rem 0.85rem 2.6rem;
          background: var(--input-bg);
          border: 1px solid var(--border);
          border-radius: 13px;
          color: var(--text);
          font-family: 'Outfit', sans-serif;
          font-size: 0.9rem; font-weight: 400;
          outline: none; transition: all 0.22s ease;
        }
        .cg-input::placeholder { color: rgba(140,170,220,0.3); }
        .cg-input:focus {
          border-color: rgba(56,217,245,0.4);
          background: rgba(15,35,90,0.7);
          box-shadow: 0 0 0 3px rgba(56,217,245,0.07), 0 0 20px rgba(26,111,255,0.1);
        }
        .cg-field.is-filled .cg-input {
          border-color: rgba(56,217,245,0.2);
          background: rgba(15,35,90,0.5);
        }

        /* chips */
        .cg-chips { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.55rem; }
        .cg-chip {
          padding: 0.3rem 0.8rem; border-radius: 50px;
          font-size: 0.73rem; font-weight: 500;
          border: 1px solid var(--border);
          background: rgba(255,255,255,0.03);
          color: var(--muted); cursor: pointer;
          transition: all 0.18s ease; user-select: none;
        }
        .cg-chip:hover { border-color: rgba(56,217,245,0.3); color: var(--text); }
        .cg-chip.on {
          background: rgba(56,217,245,0.1); border-color: var(--cyan);
          color: var(--cyan); box-shadow: 0 0 10px rgba(56,217,245,0.15);
        }

        /* pills */
        .cg-pills { display: flex; flex-wrap: wrap; gap: 0.38rem; margin-top: 0.5rem; }
        .cg-pill {
          padding: 0.26rem 0.65rem; border-radius: 7px;
          font-size: 0.7rem; font-weight: 500;
          border: 1px solid var(--border);
          background: rgba(255,255,255,0.025);
          color: var(--muted); cursor: pointer; transition: all 0.15s;
        }
        .cg-pill:hover { border-color: rgba(245,200,66,0.35); color: var(--gold); }

        /* separator */
        .cg-sep { display: flex; align-items: center; gap: 0.8rem; margin: 1.75rem 0 1.5rem; }
        .cg-sep-line { flex:1; height:1px; background: var(--border); }
        .cg-sep-txt {
          font-size: 0.65rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted);
        }

        /* button */
        .cg-btn {
          width: 100%; padding: 1rem; border: none; border-radius: 14px;
          background: linear-gradient(135deg, #1a6fff 0%, #0ea5e9 50%, #38d9f5 100%);
          color: #fff;
          font-family: 'Outfit', sans-serif;
          font-size: 0.95rem; font-weight: 700; letter-spacing: 0.03em;
          cursor: pointer; position: relative; overflow: hidden;
          display: flex; align-items: center; justify-content: center; gap: 0.5rem;
          transition: all 0.22s ease;
          box-shadow: 0 4px 24px rgba(26,111,255,0.3);
        }
        .cg-btn::after {
          content:''; position: absolute; inset:0;
          background: linear-gradient(135deg, rgba(255,255,255,0.18), transparent);
          opacity:0; transition: opacity 0.2s;
        }
        .cg-btn:hover:not(:disabled)::after { opacity:1; }
        .cg-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 40px rgba(26,111,255,0.45), 0 0 0 1px rgba(56,217,245,0.3);
        }
        .cg-btn:active:not(:disabled) { transform: translateY(0); }
        .cg-btn:disabled {
          background: linear-gradient(135deg, rgba(26,111,255,0.3), rgba(56,217,245,0.2));
          color: rgba(255,255,255,0.35); cursor: not-allowed; box-shadow: none;
        }
        .cg-btn.done {
          background: linear-gradient(135deg, #059669, #10b981);
          box-shadow: 0 0 30px rgba(16,185,129,0.4);
          animation: successPop 0.5s ease;
        }
        @keyframes successPop {
          0%  { transform: scale(0.97); }
          60% { transform: scale(1.02); }
          100%{ transform: scale(1); }
        }
        .cg-spin {
          width: 16px; height: 16px; border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.25); border-top-color: #fff;
          animation: spin 0.65s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .cg-footer {
          margin-top: 1rem; text-align: center;
          font-size: 0.72rem; color: var(--muted);
          font-style: italic; font-family: 'Crimson Pro', serif;
        }
        .cg-footer b { color: rgba(56,217,245,0.7); font-style: normal; font-weight: 400; }

        @media (max-width: 500px) {
          .cg-card { padding: 2rem 1.5rem 1.75rem; border-radius: 22px; }
          .cg-h1 { font-size: 1.25rem; }
        }
      `}</style>

      <div className="cg-wrap">
        <div className="cg-cosmos" />
        <div className="cg-stars" />
        <div className="cg-orb cg-orb-1" />
        <div className="cg-orb cg-orb-2" />
        <div className="cg-orb cg-orb-3" />

        <div className="cg-card">

          {/* Header */}
          <div className="cg-header">
            <button className="cg-back" onClick={() => nav("/home")}>←</button>
            <div className="cg-titles">
              <div className="cg-sub">Study Hub</div>
              <h1 className="cg-h1">Create Study Group</h1>
            </div>
            <div className="cg-badge">📖</div>
          </div>

          {/* Progress */}
          <div className="cg-progress-wrap">
            <div className="cg-progress-meta">
              <span className="cg-progress-label">Completion</span>
              <span className="cg-progress-count">{filledCount} / 4</span>
            </div>
            <div className="cg-bar-track">
              <div className="cg-bar-fill" style={{ width: `${(filledCount / 4) * 100}%` }} />
            </div>
          </div>

          {/* Fields */}
          <div className="cg-fields">

            <div className={`cg-field ${focused==="name"?"is-focused":""} ${name?"is-filled":""}`}>
              <label className="cg-lbl"><span className="cg-lbl-dot"/>Group Name</label>
              <div className="cg-input-row">
                <span className="cg-icon">✦</span>
                <input className="cg-input" type="text" placeholder="e.g. Midnight CS Crew"
                  value={name} onChange={e=>setName(e.target.value)}
                  onFocus={()=>setFocused("name")} onBlur={()=>setFocused(null)} />
                <span className="cg-check">✓</span>
              </div>
            </div>

            <div className={`cg-field ${focused==="subject"?"is-focused":""} ${subject?"is-filled":""}`}>
              <label className="cg-lbl"><span className="cg-lbl-dot"/>Subject</label>
              <div className="cg-input-row">
                <span className="cg-icon">◈</span>
                <input className="cg-input" type="text" placeholder="Type or select below"
                  value={subject} onChange={e=>setSubject(e.target.value)}
                  onFocus={()=>setFocused("subject")} onBlur={()=>setFocused(null)} />
                <span className="cg-check">✓</span>
              </div>
              <div className="cg-chips">
                {SUBJECTS.map(s=>(
                  <button key={s} className={`cg-chip ${subject===s?"on":""}`}
                    onClick={()=>setSubject(subject===s?"":s)}>{s}</button>
                ))}
              </div>
            </div>

            <div className={`cg-field ${focused==="college"?"is-focused":""} ${college?"is-filled":""}`}>
              <label className="cg-lbl"><span className="cg-lbl-dot"/>College / University</label>
              <div className="cg-input-row">
                <span className="cg-icon">🏛</span>
                <input className="cg-input" type="text" placeholder="e.g. Tokyo University"
                  value={college} onChange={e=>setCollege(e.target.value)}
                  onFocus={()=>setFocused("college")} onBlur={()=>setFocused(null)} />
                <span className="cg-check">✓</span>
              </div>
            </div>

            <div className={`cg-field ${focused==="time"?"is-focused":""} ${time?"is-filled":""}`}>
              <label className="cg-lbl"><span className="cg-lbl-dot"/>Meeting Time</label>
              <div className="cg-input-row">
                <span className="cg-icon">◷</span>
                <input className="cg-input" type="text" placeholder="e.g. Mon & Wed, 7PM"
                  value={time} onChange={e=>setTime(e.target.value)}
                  onFocus={()=>setFocused("time")} onBlur={()=>setFocused(null)} />
                <span className="cg-check">✓</span>
              </div>
              <div className="cg-pills">
                {TIME_PICKS.map(t=>(
                  <button key={t} className="cg-pill" onClick={()=>setTime(t)}>{t}</button>
                ))}
              </div>
            </div>

          </div>

          {/* Separator */}
          <div className="cg-sep">
            <div className="cg-sep-line"/>
            <span className="cg-sep-txt">{isValid ? "All set" : `${4-filledCount} remaining`}</span>
            <div className="cg-sep-line"/>
          </div>

          {/* Submit */}
          <button className={`cg-btn ${done?"done":""}`} onClick={submit} disabled={!isValid||submitting}>
            {done      ? <>✓ Group Created!</> :
             submitting ? <><div className="cg-spin"/> Creating…</> :
                          <>🚀 Launch Study Group</>}
          </button>

          <p className="cg-footer">
            Begins with <b>1 member</b> — invite friends after launching
          </p>

        </div>
      </div>
    </>
  );
}