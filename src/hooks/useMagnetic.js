import { useCallback, useRef, useState } from "react";

// Nudges an element gently toward the cursor while hovered — kept small
// (strength ~0.15-0.25) so it reads as polish, not a gimmick.
export default function useMagnetic(strength = 0.2) {
  const ref = useRef(null);
  const [transform, setTransform] = useState("translate(0px, 0px)");

  const onMouseMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      setTransform(`translate(${x * strength}px, ${y * strength}px)`);
    },
    [strength]
  );

  const onMouseLeave = useCallback(() => {
    setTransform("translate(0px, 0px)");
  }, []);

  return { ref, transform, onMouseMove, onMouseLeave };
}
