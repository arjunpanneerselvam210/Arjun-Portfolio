"use strict";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
export function GlassCard({ children, className = "" }) {
  return <div className={"glass card " + className} onPointerMove={(event) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", event.clientX - bounds.left + "px");
    event.currentTarget.style.setProperty("--pointer-y", event.clientY - bounds.top + "px");
  }}>{children}</div>;
}
export function SectionHead({ eyebrow, title, children }) {
  return <header className="section-head"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{children && <p>{children}</p>}</header>;
}
export function Counter({ value }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [number, setNumber] = useState(0);
  useEffect(() => {
    if (!visible || reduced) return;
    let frame = 0;
    const start = performance.now();
    const update = (time) => {
      const progress = Math.min(1, (time - start) / 850);
      setNumber(value * (1 - (1 - progress) ** 3));
      if (progress < 1) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [value, visible, reduced]);
  return <span ref={ref} aria-label={String(value)}>{(reduced ? value : number).toFixed(Number.isInteger(value) ? 0 : 2)}</span>;
}
export function Reveal({ children, className }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.48 }}>{children}</motion.div>;
}
export function GlassModal({ title, close, children }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);
  return <dialog ref={dialog} className="glass modal" aria-labelledby="modal-title" onCancel={close} onClick={(event) => {
    if (event.target === event.currentTarget) close();
  }}>
    <div className="modal-inner"><header><h2 id="modal-title">{title}</h2><button className="icon-button" onClick={close} aria-label="Close dialog"><X size={20} /></button></header>{children}</div>
  </dialog>;
}
