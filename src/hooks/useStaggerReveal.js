import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

export default function useStaggerReveal() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    const items = Array.from(container.children);
    if (!items.length) return undefined;

    const run = () => {
      animate(items, {
        opacity: [0, 1],
        y: [28, 0],
        duration: 650,
        delay: stagger(90),
        ease: 'outQuad',
      });
    };

    const rect = container.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.88 && rect.bottom > 0) {
      run();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            observer.unobserve(container);
          }
        });
      },
      { threshold: 0.15 },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return containerRef;
}
