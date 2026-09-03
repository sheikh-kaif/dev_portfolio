import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR = "a, button, .project-card, [role='button'], input, textarea";

export default function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const scale = useRef(1);
  const scaleTarget = useRef(1);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return; // skip touch devices
    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };
    const onOver = (e) => {
      if (e.target.closest?.(INTERACTIVE_SELECTOR)) scaleTarget.current = 1.7;
    };
    const onOut = (e) => {
      if (e.target.closest?.(INTERACTIVE_SELECTOR)) scaleTarget.current = 1;
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    let raf;
    const loop = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18;
      ring.current.y += (pos.current.y - ring.current.y) * 0.18;
      scale.current += (scaleTarget.current - scale.current) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 3}px, ${pos.current.y - 3}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x - 16}px, ${ring.current.y - 16}px) scale(${scale.current})`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
