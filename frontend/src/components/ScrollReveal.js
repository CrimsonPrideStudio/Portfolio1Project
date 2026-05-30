"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register ScrollTrigger safely on the client side
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollReveal({ children, delay = 0, yOffset = 30, duration = 0.65, className = "" }) {
  const elementRef = useRef(null);

  useGSAP(() => {
    if (!elementRef.current) return;

    gsap.fromTo(
      elementRef.current,
      {
        opacity: 0,
        y: yOffset,
      },
      {
        opacity: 1,
        y: 0,
        duration: duration,
        delay: delay,
        ease: "power3.out", // premium luxurious decelerating curve
        scrollTrigger: {
          trigger: elementRef.current,
          start: "top 86%", // triggers when element is 14% inside the viewport, making the slide highly visible
          toggleActions: "play none none none",
          once: true,
        },
      }
    );
  }, { scope: elementRef });

  return (
    <div ref={elementRef} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
