"use client";

import { useInView } from 'react-intersection-observer';
import { cn } from '@/lib/utils';

// --- Helper Component for Scroll Animations ---
const AnimateOnScroll = ({ children, delay = 0, className = '', threshold = 0.1 }: { children: React.ReactNode, delay?: number, className?: string, threshold?: number }) => {
  const { ref, inView } = useInView({
    threshold: threshold,
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-700 ease-out',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default AnimateOnScroll;
