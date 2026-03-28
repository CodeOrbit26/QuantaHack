'use client';

import { ReactLenis } from '@studio-freight/react-lenis';

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 0.8, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 2 }}>
      {children as any}
    </ReactLenis>
  );
}
