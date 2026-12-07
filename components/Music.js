"use client";
import { useEffect, useRef, useState } from "react";
import { BASE } from "../data/base";

const TARGET = 0.45;

export default function Music() {
  const ref = useRef(null);
  const fade = useRef(null);
  const [on, setOn] = useState(false);
  const wantOn = useRef(true); // false once the visitor mutes on purpose

  const ramp = (to, done) => {
    const a = ref.current; if (!a) return;
    clearInterval(fade.current);
    fade.current = setInterval(() => {
      const d = to - a.volume;
      if (Math.abs(d) < 0.03) { a.volume = to; clearInterval(fade.current); done?.(); }
      else a.volume = Math.max(0, Math.min(1, a.volume + Math.sign(d) * 0.03));
    }, 60);
  };

  const play = async () => {
    const a = ref.current; if (!a) return false;
    try { a.volume = 0; await a.play(); setOn(true); ramp(TARGET); return true; } catch { return false; }
  };
  const pause = () => { ramp(0, () => ref.current?.pause()); setOn(false); };

  useEffect(() => {
    wantOn.current = localStorage.getItem("bgm") !== "off";
    if (wantOn.current) play();
    const first = () => {
      if (wantOn.current && ref.current?.paused) play();
      window.removeEventListener("pointerdown", first);
      window.removeEventListener("keydown", first);
    };
    window.addEventListener("pointerdown", first);
    window.addEventListener("keydown", first);
    return () => { window.removeEventListener("pointerdown", first); window.removeEventListener("keydown", first); clearInterval(fade.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = (e) => {
    e.stopPropagation();
    if (on) { wantOn.current = false; localStorage.setItem("bgm", "off"); pause(); }
    else { wantOn.current = true; localStorage.setItem("bgm", "on"); play(); }
  };

  return (
    <>
      <audio ref={ref} src={`${BASE}/sitaram-bgm.mp3`} loop preload="auto" />
      <button className={`music ${on ? "playing" : ""}`} onClick={toggle} aria-label={on ? "Mute music" : "Play music"} title={on ? "Mute music" : "Play instrumental"}>
        <span className="eq"><i /><i /><i /><i /></span>
        <span className="mt">{on ? "Music on" : "Play music"}</span>
      </button>
    </>
  );
}
