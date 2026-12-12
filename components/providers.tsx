"use client";

import "lenis/dist/lenis.css";
import { ReactLenis, useLenis } from "lenis/react";
import { LazyMotion, MotionConfig, domMax } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { EditorialCursor } from "./editorial-cursor";
import { OverlayProvider } from "./overlay-provider";
import { ToastProvider } from "./toast-provider";

function RouteScrollSync() {
  const pathname = usePathname();
  const lenis = useLenis();
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      if (!window.location.hash) {
        lenis?.scrollTo(0, { immediate: true });
      }
    }
  }, [pathname, lenis]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <LazyMotion features={domMax} strict>
        <ReactLenis
          root
          options={{
            autoRaf: true,
            lerp: 0.085,
            duration: 1.15,
            smoothWheel: true,
            anchors: true,
            respectReducedMotion: true,
          }}
        >
          <RouteScrollSync />
          <ToastProvider>
            <OverlayProvider>
              {children}
              <EditorialCursor />
            </OverlayProvider>
          </ToastProvider>
        </ReactLenis>
      </LazyMotion>
    </MotionConfig>
  );
}
