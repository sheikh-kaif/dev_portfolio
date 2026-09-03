import { useCallback, useRef, useState } from "react";

// Subtle 3D tilt that follows the cursor within an element's bounds.
export default function useTilt(maxTilt = 6) {
  const ref = useRef(null);
  const [transform, setTransform] = useState(
    "perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0)"
  );

  const onMouseMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - y) * maxTilt * 2;
      setTransform(
        `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`
      );
    },
    [maxTilt]
  );

  const onMouseLeave = useCallback(() => {
    setTransform("perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0)");
  }, []);

  return { ref, transform, onMouseMove, onMouseLeave };
}
