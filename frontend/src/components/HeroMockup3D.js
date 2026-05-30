"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroMockup3D() {
  const containerRef = useRef(null);

  // Smooth scroll parallax effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  // 3D rotation and vertical shift as the user scrolls
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [25, 0, -10]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [150, 0, -150]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9]);

  return (
    <div className="hero-mockup-container" ref={containerRef} style={{ perspective: 1500 }}>
      <motion.div style={{ rotateX, y, scale, transformStyle: "preserve-3d" }}>
        <motion.div
          className="hero-mockup"
          animate={{ y: [0, -20, 0], rotateZ: [0, 1, 0, -1, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{ boxShadow: "0 40px 100px -20px rgba(0,0,0,0.5)" }}
        >
          {/* This represents the "light bd screen" dashboard */}
          <div className="mockup-inner">
            <div className="mockup-header"></div>
            <div className="mockup-body">
              <div className="mockup-col-1">
                <div className="mockup-block block-image mockup-skeleton-4"></div>
                <div className="mockup-block mockup-skeleton-1"></div>
                <div className="mockup-block mockup-skeleton-2"></div>
              </div>
              <div className="mockup-col-2">
                <div className="mockup-block mockup-skeleton-3"></div>
                <div className="mockup-block block-image mockup-skeleton-5"></div>
              </div>
              <div className="mockup-col-3">
                <div className="mockup-block block-tall mockup-skeleton-6"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
