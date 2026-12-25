import { createElement, useEffect, useRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { useAnimations } from './animationContext';

type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'section' | 'article' | 'li';
  children: ReactNode;
  /** How far out of step this item starts. Neighbours with different values land together. */
  delay?: number;
};

// Items below the fold start at different depths and arrive in line at the same moment.
// Nothing is hidden in the HTML, so the page stays readable without JavaScript.
export function Reveal({ as = 'div', children, delay = 0, ...props }: RevealProps) {
  const element = useRef<HTMLElement>(null);
  const { enabled } = useAnimations();

  useEffect(() => {
    const node = element.current;
    if (!node || !enabled || node.getBoundingClientRect().top < window.innerHeight) return;
    node.style.opacity = '0';
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      node.style.opacity = '';
      node.animate(
        [{ opacity: 0, transform: `translateY(${28 + delay * 420}px)` }, { opacity: 1, transform: 'none' }],
        { duration: 800, easing: 'cubic-bezier(.2,.8,.2,1)' },
      );
    }, { rootMargin: '0px 0px -8% 0px' });
    observer.observe(node);
    return () => { observer.disconnect(); node.style.opacity = ''; };
  }, [enabled, delay]);

  return createElement(as, { ...props, ref: element }, children);
}
