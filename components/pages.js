"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { BASE } from "../data/base";
import { profile, stats, experience, projects, skills, education, chapters } from "../data/resume";

const stop = (e) => e.stopPropagation();

/* which sides are currently visible → drives reveal animations */
export const ActiveCtx = createContext(null);
const OnCtx = createContext(true);
export const useOn = () => useContext(OnCtx);
export function PageScope({ side, children }) {
  const act = useContext(ActiveCtx);
  const on = act === null ? true : act.includes(side);
  return <OnCtx.Provider value={on}>{children}</OnCtx.Provider>;
}
const Pg = ({ children, cls = "" }) => {
  const on = useOn();
  return <div className={`page-in ${on ? "on" : ""} ${cls}`}>{children}</div>;
};

function Count({ to, pre = "", suf = "" }) {
  const on = useOn();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!on) { setV(0); return; }
    let raf, t0;
    const d = setTimeout(() => {
      const f = (t) => {
        t0 ??= t;
        const k = Math.min(1, (t - t0) / 1300);
        setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(f);
      };
      raf = requestAnimationFrame(f);
    }, 700);
    return () => { clearTimeout(d); cancelAnimationFrame(raf); };
  }, [on, to]);
  return <>{pre}{v}{suf}</>;
}

function Flow({ items }) {
  const on = useOn();
  const n = items.length;
  const [step, setStep] = useState(-1); // -1 idle, 0..n-1 running node, n = complete
  const timer = useRef(null);
  const run = () => {
    clearInterval(timer.current);
    setStep(-1);
    let k = -1;
    timer.current = setInterval(() => {
      k += 1;
      setStep(k);
      if (k >= n) clearInterval(timer.current);
    }, 700);
  };
  useEffect(() => {
    if (!on) { clearInterval(timer.current); setStep(-1); return; }
    const d = setTimeout(run, 900);
    return () => { clearTimeout(d); clearInterval(timer.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);
  const done = step >= n;
  return (
    <div className="flow">
      <div className="flow-row">
        {items.map((f, k) => (
          <span key={f} className="fl">
            <button type="button" className={`node ${step >= k ? "lit" : ""} ${step === k ? "cur" : ""}`}
              onClick={(e) => { stop(e); clearInterval(timer.current); setStep(k); }}>{f}</button>
            {k < n - 1 && <em className={step > k ? "lit" : ""}>→</em>}
          </span>
        ))}
      </div>
      <div className="term">
        <p><b>$</b> run pipeline --verbose</p>
        {items.map((f, k) => step >= k && (
          <p key={f} className="ln"><span>[{k + 1}/{n}]</span> {f} <i>{"·".repeat(Math.max(2, 14 - f.length))}</i> <u>{step > k ? "done ✓" : "running…"}</u></p>
        ))}
        {done && <p className="ln fin-ln">✔ pipeline complete</p>}
      </div>
      <button type="button" className="replay" onClick={(e) => { stop(e); run(); }}>{done ? "↻ Run again" : "▶ Run pipeline"}</button>
    </div>
  );
}

const Head = ({ no, kicker, title }) => (
  <header className="head">
    <span className="kicker">{kicker}</span>
    <h2>{title}</h2>
    <span className="no">{no}</span>
    <i className="rule" />
  </header>
);

const ROLES = ["AI Developer", "GenAI & RAG Engineer", "Python Software Engineer", "LangChain · LangGraph"];
const ORBIT = ["LangChain", "RAG", "FastAPI", "Docker", "Python", "LangGraph", "Gemini", "SQL"];
const CODE = ["rag.query(doc)", "graph.invoke(state)", "app = FastAPI()", "docker build .", "chain | llm | parser", "ocr.extract(pdf)", "embed(chunks)", "uvicorn main:app", "df.to_excel()", "git push origin"];

function Typer() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = ROLES[i];
    const t = setTimeout(() => {
      if (!del && n < w.length) setN(n + 1);
      else if (!del) setDel(true);
      else if (n > 0) setN(n - 1);
      else { setDel(false); setI((i + 1) % ROLES.length); }
    }, !del && n === w.length ? 1400 : del ? 28 : 65);
    return () => clearTimeout(t);
  }, [n, del, i]);
  return <span className="typer">{ROLES[i].slice(0, n)}<i className="caret" /></span>;
}

export function Cover({ onOpen }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  return (
    <div className="cover" onMouseMove={move}>
      <div className="rain" aria-hidden>
        {CODE.map((c, i) => (
          <span key={c} style={{ left: `${(i * 37) % 92}%`, animationDelay: `${-i * 2.3}s`, animationDuration: `${14 + (i % 4) * 4}s` }}>{c}</span>
        ))}
      </div>
      <span className="shine" aria-hidden />
      <i className="ribbon" aria-hidden />
      <div className="foil-frame">
        <span className="corner tl" /><span className="corner tr" />
        <span className="corner bl" /><span className="corner br" />
        <p className="cv-top">PORTFOLIO · VOLUME 2026</p>

        <div className="orbit-stage">
          <div className="ring r1"><i /></div>
          <div className="ring r2">
            {ORBIT.map((t, k) => (
              <b key={t} className="o-chip" style={{ "--a": `${k * (360 / ORBIT.length)}deg` }}><span>{t}</span></b>
            ))}
          </div>
          <div className="medal">
            <span className="halo" />
            <img src={`${BASE}/aditya.png`} alt="Aditya Kumar Mishra" />
          </div>
          <span className="spark s1">✦</span><span className="spark s2">✦</span><span className="spark s3">✦</span>
        </div>

        <h1 className="cv-title">
          <span>Aditya</span>
          <span>Kumar Mishra</span>
        </h1>
        <p className="cv-sub"><Typer /></p>
        <p className="cv-tag">SquareYards · Gurugram · Urban Money</p>
        <button className="open-btn" onClick={(e) => { stop(e); onOpen(); }}><span>Open the book</span> <em>→</em></button>
      </div>
    </div>
  );
}

export function Portrait({ goTo }) {
  return (
    <>
      <div className="kashi" aria-hidden style={{ "--kashi": `url(${BASE}/kashi.jpg)` }}><span>Kashi ✦</span></div>
    <Pg>
      <div className="polaroid">
        <i className="tape t1" /><i className="tape t2" />
        <div className="ph"><img src={`${BASE}/aditya.png`} alt="Aditya Kumar Mishra" /></div>
        <p className="hand">Aditya — building things that think ✦</p>
      </div>
      <div className="toc">
        <h3>Table of Contents</h3>
        <ol>
          {chapters.slice(2, 11).map((c, i) => (
            <li key={c.id}>
              <button onClick={(e) => { stop(e); goTo(i + 2); }}>
                <span>{c.label}</span><b className="dots" /><em>{i + 2 < 10 ? `0${i + 2}` : i + 2}</em>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Pg>
    </>
  );
}

export function About() {
  return (
    <Pg>
      <Head no="Chapter I" kicker="Prologue" title="Hello, I’m Aditya." />
      <p className="lead dropcap">{profile.summary}</p>
      <div className="stats">
        {stats.map((s) => (
          <div key={s.l} className="stat">
            <b><Count to={s.to} pre={s.pre} suf={s.suf} /></b>
            <span>{s.l}</span>
          </div>
        ))}
      </div>
      <p className="hand sign">— currently @ SquareYards, Gurugram</p>
    </Pg>
  );
}

export function Experience({ i }) {
  const e = experience[i];
  const [focus, setFocus] = useState(-1);
  return (
    <Pg>
      <Head no={`Chapter II · ${i + 1}/2`} kicker="Experience" title={e.company} />
      <div className="role">
        <b>{e.role}</b>
        <span className="chip y">{e.period}</span>
      </div>
      {e.note && <p className="note">{e.note}</p>}
      <ul className="pts tline">
        {e.points.map((p, k) => (
          <li key={p} className={focus === -1 ? "" : focus === k ? "foc" : "dimmed"}
            onClick={(ev) => { stop(ev); setFocus(focus === k ? -1 : k); }}>
            <i className="dot">{k + 1}</i>{p}
          </li>
        ))}
      </ul>
      <p className="tip">tap a point to focus it</p>
      <div className="chips">{e.tags.map((t) => <span key={t} className="chip pop">{t}</span>)}</div>
      {i === 0 && <div className="callout"><b>Highlight</b> Replaced Jira org-wide with a self-hosted OpenProject — full data migration, zero licence cost.</div>}
      {i === 1 && <div className="callout"><b>Highlight</b> 90% less manual reporting through Python + SQL automation.</div>}
    </Pg>
  );
}

export function Project({ i }) {
  const p = projects[i];
  return (
    <Pg>
      <Head no={`Chapter III · ${i + 1}/3`} kicker="Project" title={p.title} />
      <Flow items={p.flow} />
      <span className="ghost" aria-hidden>0{i + 1}</span>
      <ul className="pts tline">
        {p.points.map((t, k) => <li key={t}><i className="dot">{k + 1}</i>{t}</li>)}
      </ul>
      <div className="chips">
        {p.stack.map((s) => <span key={s} className="chip pop">{s}</span>)}
      </div>
    </Pg>
  );
}


const Cube = ({ w, h, d, cls = "", style, children }) => (
  <div className={`cube ${cls}`} style={{ "--w": `${w}em`, "--h": `${h}em`, "--d": `${d}em`, ...style }}>
    <i className="f fr">{children}</i><i className="f bk" /><i className="f lf" /><i className="f rt" /><i className="f tp" /><i className="f bt" />
  </div>
);

function Robot({ msg, onPoke }) {
  const stage = useRef(null);
  const [jump, setJump] = useState(false);
  useEffect(() => {
    const mv = (e) => {
      const el = stage.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
      const cl = (v) => Math.max(-1, Math.min(1, v));
      el.style.setProperty("--ry", `${cl(dx) * 42}deg`);
      el.style.setProperty("--rx", `${cl(dy) * -16}deg`);
      el.style.setProperty("--ex", `${cl(dx) * 3.5}px`);
      el.style.setProperty("--ey", `${cl(dy) * 2.5}px`);
    };
    window.addEventListener("mousemove", mv);
    return () => window.removeEventListener("mousemove", mv);
  }, []);
  const poke = (e) => {
    stop(e);
    setJump(true); setTimeout(() => setJump(false), 800);
    onPoke();
  };
  return (
    <div className="robot-wrap" onClick={stop}>
      <div className={`bot3d ${jump ? "jump" : ""}`} ref={stage} onClick={poke} role="button" aria-label="AKM-Bot — click me" title="Click me!">
        <div className="bot-rot">
          <div className="bot-sway">
            <div className="bot-float">
              <div className="part" style={{ top: "0em" }}><Cube w={.55} h={.55} d={.55} cls="bulb" /></div>
              <div className="part" style={{ top: ".55em" }}><Cube w={.16} h={.7} d={.16} cls="metal" /></div>
              <div className="part head" style={{ top: "1.25em" }}>
                <Cube w={4.6} h={3.5} d={3.8} cls="metal">
                  <span className="visor">
                    <span className="eye"><b /></span><span className="eye"><b /></span>
                  </span>
                  <span className="mouth" />
                </Cube>
                <Cube w={.5} h={1.3} d={1.1} cls="gold ear l" />
                <Cube w={.5} h={1.3} d={1.1} cls="gold ear r" />
              </div>
              <div className="part" style={{ top: "4.95em" }}>
                <Cube w={3.8} h={3} d={2.8} cls="metal">
                  <span className="panel"><i /><i /><i /></span>
                </Cube>
                <Cube w={.9} h={2.5} d={.9} cls="metal arm l" />
                <div className="arm-r"><Cube w={.9} h={2.5} d={.9} cls="metal"><span className="rhand" /></Cube></div>
              </div>
            </div>
          </div>
        </div>
        <span className="bot-shadow" />
      </div>
      <p className="bubble" key={msg}><b>AKM‑Bot</b>{msg}</p>
    </div>
  );
}

const SHORT = ["AI", "Backend", "DevOps", "Data / ML", "Soft"];
const FACTS = [
  "Built by Aditya with Next.js, React & Framer Motion ✦",
  "Aditya builds GenAI & RAG pipelines at SquareYards, Gurugram.",
  "He cut manual reporting effort by 90% at GeeksforGeeks.",
  "He replaced Jira org-wide with a self-hosted OpenProject.",
  "Favourite stack: Python · LangChain · LangGraph · FastAPI.",
  "He tracked 300+ Campus Ambassadors with live dashboards.",
];
export function Skills() {
  const [g, setG] = useState(-1);
  const [hint, setHint] = useState("");
  const [fact, setFact] = useState(-1);
  const base = g === -1 ? "Hi! Tap a tab, hover a skill, or poke me ✦" : `Scanning ${skills[g].g}… ${skills[g].items.length} skills found ✓`;
  const msg = hint || (fact >= 0 ? FACTS[fact] : base);
  return (
    <Pg>
      <Head no="Chapter IV" kicker="Toolbox" title="Technical Skills" />
      <div className="tabs">
        <button className={g === -1 ? "on" : ""} onClick={(e) => { stop(e); setG(-1); setFact(-1); }}>All</button>
        {SHORT.map((t, k) => (
          <button key={t} className={g === k ? "on" : ""} onClick={(e) => { stop(e); setG(k); setFact(-1); }}>{t}</button>
        ))}
      </div>
      <Robot msg={msg} onPoke={() => setFact((f) => (f + 1) % FACTS.length)} />
      <div className="skl">
        {skills.map((s, k) => (
          <div key={s.g} className={g === -1 || g === k ? "" : "dimmed"}>
            <h4>{s.g}</h4>
            <div className="chips">
              {s.items.map((x) => (
                <span key={x} className="chip pop" onMouseEnter={() => setHint(`${x} — part of my ${s.g} toolkit ✓`)} onMouseLeave={() => setHint("")}>{x}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Pg>
  );
}

export function Education() {
  return (
    <Pg>
      <Head no="Chapter V" kicker="Learning" title="Education" />
      <div className="edu tl2">
        {education.map((e) => (
          <div key={e.t} className="ed-i">
            <i className="dot2" />
            <span className="chip y">{e.y}</span>
            <b>{e.t}</b>
            {e.s && <p>{e.s}</p>}
            {e.x && <p className="note">Coursework: {e.x}</p>}
          </div>
        ))}
      </div>
    </Pg>
  );
}

export function Contact() {
  const [copied, setCopied] = useState("");
  const rows = [
    ["✉", "Email", profile.email, `mailto:${profile.email}`, profile.email],
    ["in", "LinkedIn", "aditya-kumar-mishra-", profile.linkedin, profile.linkedin],
    ["{}", "GitHub", "Aditya10009", profile.github, profile.github],
  ];
  const copy = (e, l, txt) => {
    e.preventDefault(); e.stopPropagation();
    navigator.clipboard?.writeText(txt);
    setCopied(l);
    setTimeout(() => setCopied(""), 1600);
  };
  return (
    <Pg>
      <Head no="Epilogue" kicker="Contact" title="Let’s build something." />
      <p className="lead">Open to AI / GenAI engineering roles and collaborations. Drop a line — I reply fast.</p>
      <div className="links">
        {rows.map(([ic, l, v, h, c]) => (
          <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer" onClick={stop}>
            <span className="ic">{ic}</span>
            <span className="lt"><small>{l}</small><b>{v}</b></span>
            <button className={`cp ${copied === l ? "ok" : ""}`} onClick={(e) => copy(e, l, c)}>{copied === l ? "Copied ✓" : "Copy"}</button>
          </a>
        ))}
      </div>
      <p className="note">📍 {profile.location}</p>
    </Pg>
  );
}

export function End({ onRestart }) {
  return (
    <div className="cover back">
      <div className="foil-frame">
        <span className="corner tl" /><span className="corner tr" />
        <span className="corner bl" /><span className="corner br" />
        <button className="fin" title="Back to cover" aria-label="Fin — back to cover" onClick={(e) => { stop(e); onRestart(); }}>Fin.</button>
      </div>
    </div>
  );
}
