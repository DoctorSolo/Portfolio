import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

function AnimatedCounter({ target, duration = 1600, suffix = "" }) {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const shouldAnimate = !reduceMotion && target !== 0 && duration > 0;

  useEffect(() => {
    if (!shouldAnimate) return;

    let frame;
    let start = null;
    const animate = (timestamp) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, shouldAnimate]);

  return (
    <>
      {shouldAnimate ? count : target}
      {suffix}
    </>
  );
}

export default AnimatedCounter;
