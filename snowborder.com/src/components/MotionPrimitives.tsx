import type { ReactNode } from "react";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  return (
    <div
      data-reveal=""
      style={
        delay > 0
          ? { transitionDelay: `${Math.round(delay * 1000)}ms` }
          : undefined
      }
      className={`reveal-block ${className}`}
    >
      {children}
    </div>
  );
}
