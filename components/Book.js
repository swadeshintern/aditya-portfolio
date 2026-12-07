"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { BASE } from "../data/base";
import { chapters } from "../data/resume";
import { ActiveCtx, PageScope, Cover, Portrait, About, Experience, Project, Skills, Education, Contact, End } from "./pages";

const sideCur = (s) => (s === 0 ? 0 : Math.ceil(s / 2));

function renderSide(s, api) {
  return <PageScope side={s}>{renderInner(s, api)}</PageScope>;
}

function renderInner(s, api) {
  switch (s) {
    case 0: return <Cover onOpen={() => api.go(1)} />;
    case 1: return <Portrait goTo={api.goTo} />;
    case 2: return <About />;
    case 3: return <Experience i={0} />;
    case 4: return <Experience i={1} />;
    case 5: return <Project i={0} />;
    case 6: return <Project i={1} />;
    case 7: return <Project i={2} />;
    case 8: return <Skills />;
    case 9: return <Education />;
    case 10: return <Contact />;
    default: return <End onRestart={() => api.go(0)} />;
  }
}

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--gx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--gy", `${e.clientY - r.top}px`);
};
const isDark = (s) => s === 0 || s === 11;

export default function Book() {
  const SIDES = chapters.length; // 12
  const N = SIDES / 2; // leaves
  const [cur, setCur] = useState(0);
  const [moving, setMoving] = useState([]);
  const [small, setSmall] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [mcur, setMcur] = useState(0);
  const [mmove, setMmove] = useState(-1);
  const mcurRef = useRef(0);
  const mtimer = useRef();
  const touch = useRef(null);
  const [motes, setMotes] = useState([]);
  const timer = useRef();

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const f = () => setSmall(mq.matches);
    f();
    setMounted(true);
    mq.addEventListener("change", f);
    setMotes(Array.from({ length: 26 }, () => ({
      l: Math.random() * 100, s: 2 + Math.random() * 4, d: 10 + Math.random() * 18, t: -Math.random() * 20,
    })));
    return () => mq.removeEventListener("change", f);
  }, []);

  const [instant, setInstant] = useState(false);
  const curRef = useRef(0);
  useEffect(() => {
    const m = /^#page-(\d+)$/.exec(window.location.hash);
    if (m) { const t = Math.min(N, +m[1]); curRef.current = t; setInstant(true); setCur(t); setTimeout(() => setInstant(false), 300); }
  }, [N]);
  const [prev, setPrev] = useState(0);
  const go = useCallback((n) => {
    const c = curRef.current;
    const t = Math.max(0, Math.min(N, n));
    if (t === c) return;
    const lo = Math.min(c, t), hi = Math.max(c, t);
    curRef.current = t;
    setPrev(c);
    setMoving(Array.from({ length: hi - lo }, (_, i) => lo + i));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMoving([]), 1500);
    setCur(t);
  }, [N]);

  const goTo = useCallback((side) => go(sideCur(side)), [go]);
  const api = { go, goTo };

  const mgo = useCallback((n) => {
    const c = mcurRef.current;
    const t = Math.max(0, Math.min(SIDES - 1, n));
    if (t === c) return;
    mcurRef.current = t;
    setMmove(Math.min(c, t));
    clearTimeout(mtimer.current);
    mtimer.current = setTimeout(() => setMmove(-1), 1300);
    setMcur(t);
  }, [SIDES]);

  useEffect(() => {
    const k = (e) => {
      if (small) {
        if (e.key === "ArrowRight") mgo(mcurRef.current + 1);
        if (e.key === "ArrowLeft") mgo(mcurRef.current - 1);
        return;
      }
      if (e.key === "ArrowRight") go(curRef.current + 1);
      if (e.key === "ArrowLeft") go(curRef.current - 1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [go, small, mgo]);

  const activeSides = cur === 0 ? [0] : cur === N ? [SIDES - 1] : [2 * cur - 1, 2 * cur];

  const dust = (
    <div className="motes" aria-hidden>
      {motes.map((m, i) => (
        <span key={i} style={{ left: `${m.l}%`, width: m.s, height: m.s, animationDuration: `${m.d}s`, animationDelay: `${m.t}s` }} />
      ))}
    </div>
  );

  if (!mounted) return <main className="stage" suppressHydrationWarning />;

  /* ---------- Phone: single-page 3D book ---------- */
  if (small) {
    const mapi = { go: mgo, goTo: mgo };
    const onTS = (e) => { const t = e.touches[0]; touch.current = [t.clientX, t.clientY]; };
    const onTE = (e) => {
      if (!touch.current) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touch.current[0], dy = t.clientY - touch.current[1];
      touch.current = null;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6) mgo(mcurRef.current + (dx < 0 ? 1 : -1));
    };
    return (
      <ActiveCtx.Provider value={[mcur]}>
        <main className="stage single" onTouchStart={onTS} onTouchEnd={onTE}>
          {dust}
          <div className="topbar">
            <span className="logo sitaram" role="img" aria-label="॥ सीताराम ॥" style={{ "--sr": `url(${BASE}/sitaram.png)` }} />
            <span className="status">{chapters[mcur].label}</span>
          </div>
          <div className="book-wrap">
            <div className="book">
              {Array.from({ length: SIDES }, (_, i) => {
                const flipped = mcur > i;
                const z = mmove === i ? 100 : flipped ? i : SIDES - i;
                return (
                  <motion.div
                    key={i}
                    className="leaf"
                    initial={false}
                    animate={{ rotateY: flipped ? -180 : 0 }}
                    transition={{ duration: 0.9, ease: [0.645, 0.045, 0.355, 1] }}
                    style={{ zIndex: z }}
                  >
                    <div className={`face front ${isDark(i) ? "dark" : "paper right"} ${mcur === i ? "" : "ghosted"}`}>
                      {renderSide(i, mapi)}
                      {!isDark(i) && <Foot s={i} />}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <div className="m-nav">
            <button onClick={() => mgo(mcur - 1)} disabled={mcur === 0} aria-label="Previous page">‹</button>
            <span>{mcur + 1} / {SIDES}</span>
            <button onClick={() => mgo(mcur + 1)} disabled={mcur === SIDES - 1} aria-label="Next page">›</button>
          </div>
          <nav className="dock">
            {chapters.slice(1, 11).map((c, i) => (
              <button key={c.id} className={mcur === i + 1 ? "on" : ""} onClick={() => mgo(i + 1)}>{c.label}</button>
            ))}
          </nav>
          <p className="hint">swipe or tap ‹ › to turn pages</p>
        </main>
      </ActiveCtx.Provider>
    );
  }

  /* ---------- Desktop: 3D flipping book ---------- */
  return (
    <ActiveCtx.Provider value={activeSides}>
    <main className="stage">
      {dust}
      <div className="topbar">
        <span className="logo sitaram" role="img" aria-label="॥ सीताराम ॥" style={{ "--sr": `url(${BASE}/sitaram.png)` }} />
        <span className="status">{activeSides.map((s) => chapters[s].label).join("  ·  ")}</span>
      </div>

      <div className="book-wrap">
        <motion.div
          className="book"
          initial={false}
          animate={{ x: cur === 0 ? "-25%" : cur === N ? "25%" : "0%" }}
          transition={{ duration: instant ? 0 : 1, ease: [0.645, 0.045, 0.355, 1] }}
        >
          {cur > 0 && cur < N && <div className="spine-shadow" />}
          {Array.from({ length: N }, (_, k) => {
            const flipped = cur > k;
            const base = flipped ? k : N - k;
            const z = moving.includes(k) ? 50 + base : base;
            const dist = flipped ? k - prev : prev - 1 - k;
            return (
              <motion.div
                key={k}
                className="leaf"
                initial={false}
                animate={{ rotateY: flipped ? -180 : 0 }}
                transition={{ duration: instant ? 0 : 1.05, ease: [0.645, 0.045, 0.355, 1], delay: instant ? 0 : Math.max(0, Math.min(dist, 6)) * 0.07 }}
                style={{ zIndex: z }}
              >
                <div className={`face front ${isDark(2 * k) ? "dark" : "paper right"} ${activeSides.includes(2 * k) ? "" : "ghosted"}`} onMouseMove={spot}>
                  {renderSide(2 * k, api)}
                  {!isDark(2 * k) && <Foot s={2 * k} />}
                  {cur === k && k > 0 && <button className="turn r" aria-label="Next page" onClick={() => go(cur + 1)} />}
                </div>
                <div className={`face back ${isDark(2 * k + 1) ? "dark" : "paper left"} ${activeSides.includes(2 * k + 1) ? "" : "ghosted"}`} onMouseMove={spot}>
                  {renderSide(2 * k + 1, api)}
                  {!isDark(2 * k + 1) && <Foot s={2 * k + 1} />}
                  {cur === k + 1 && <button className="turn l" aria-label="Previous page" onClick={() => go(cur - 1)} />}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <button className={`arrow prev ${cur === 0 ? "off" : ""}`} onClick={() => go(cur - 1)} aria-label="Previous">‹</button>
        <button className={`arrow next ${cur === N ? "off" : ""}`} onClick={() => go(cur + 1)} aria-label="Next">›</button>
      </div>

      <nav className="dock">
        {chapters.slice(1, 11).map((c, i) => {
          const s = i + 1;
          const on = activeSides.includes(s);
          return (
            <button key={c.id} className={on ? "on" : ""} onClick={() => goTo(s)}>{c.label}</button>
          );
        })}
      </nav>
      <p className="hint">← → arrow keys or tap the page corners to turn pages</p>
    </main>
    </ActiveCtx.Provider>
  );
}

const Foot = ({ s }) => <span className="pg">— {s} —</span>;
