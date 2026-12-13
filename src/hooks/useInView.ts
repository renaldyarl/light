import { useEffect, useRef, useState } from 'react';

/** Becomes true the first time the element reaches `threshold` visibility, then stops observing. */
export function useInView<T extends Element>(threshold: number) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || inView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, inView]);

  return { ref, inView };
}
