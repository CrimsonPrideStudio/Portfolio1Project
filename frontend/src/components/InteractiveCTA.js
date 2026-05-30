"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import styles from "./InteractiveCTA.module.css";

export default function InteractiveCTA() {
  const sectionRef = useRef(null);
  const vLinesRef = useRef([]);
  const hLinesRef = useRef([]);
  const nodeRefs = useRef([]);

  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });
  const [isInside, setIsInside] = useState(false);
  const [isMoving, setIsMoving] = useState(false);

  const timeoutRef = useRef(null);

  // Mouse coordinates (Target vs Current)
  const targetX = useRef(0);
  const targetY = useRef(0);
  
  // Speed-based squash & stretch tracking
  const velocity = useRef(0);
  const lastMousePos = useRef({ x: 0, y: 0 });

  // Worm nodes coordinate tracking (5-node chain)
  const nodes = useRef(
    Array.from({ length: 5 }, () => ({ x: 0, y: 0 }))
  );

  // Tracks smooth opacity variable
  const opacityVal = useRef(0);

  // Grid line spacings
  const lineSpacing = 65;

  useEffect(() => {
    // 1. Observe dimensions dynamically to stay responsive
    if (!sectionRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    // 2. High-performance 60fps animation loop
    let animationFrameId;

    const animate = () => {
      // Smoothly animate the opacity value (0 when outside, 0.95 when moving inside, 0.4 when still)
      const targetOpacity = isInside ? (isMoving ? 0.95 : 0.4) : 0;
      opacityVal.current += (targetOpacity - opacityVal.current) * 0.12;

      // Update worm node coordinate chain (Caterpillar physics)
      // Head node follows target mouse coordinates
      nodes.current[0].x += (targetX.current - nodes.current[0].x) * 0.18;
      nodes.current[0].y += (targetY.current - nodes.current[0].y) * 0.18;

      // Rest of nodes follow the preceding node in series
      for (let i = 1; i < nodes.current.length; i++) {
        nodes.current[i].x += (nodes.current[i - 1].x - nodes.current[i].x) * 0.25;
        nodes.current[i].y += (nodes.current[i - 1].y - nodes.current[i].y) * 0.25;
      }

      // Mouse speed tracking for velocity-based squash & stretch
      const mouseDx = targetX.current - lastMousePos.current.x;
      const mouseDy = targetY.current - lastMousePos.current.y;
      const speed = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy);
      velocity.current += (speed - velocity.current) * 0.15; // smooth damping
      lastMousePos.current = { x: targetX.current, y: targetY.current };

      const mX = nodes.current[0].x;
      const mY = nodes.current[0].y;
      const R = 130; // localized lens warp radius (px)
      const maxDeflection = 32; // grid lens warp intensity (px)

      const w = dimensions.width;
      const h = dimensions.height;

      // A. Warp Vertical Grid Lines (Localized 3D Spherical Lens)
      const vCount = Math.floor(w / lineSpacing) + 1;
      for (let i = 0; i < vCount; i++) {
        const xBase = i * lineSpacing;
        const pathEl = vLinesRef.current[i];
        if (pathEl) {
          const dx = xBase - mX;
          
          // Performance optimization: only compute local segments if within radius
          if (Math.abs(dx) < R && opacityVal.current > 0.01) {
            const segments = 16;
            let dAttr = `M ${xBase} 0`;
            for (let k = 1; k <= segments; k++) {
              const yBase = k * (h / segments);
              const dy = yBase - mY;
              const dist = Math.sqrt(dx * dx + dy * dy);
              let xWarped = xBase;
              let yWarped = yBase;

              if (dist < R) {
                const factor = Math.pow(1 - dist / R, 2);
                const distance = Math.max(dist, 0.1);
                // Push points outwards away from cursor to simulate 3D convex lens magnification
                const pushX = (dx / distance) * factor * maxDeflection * opacityVal.current;
                const pushY = (dy / distance) * factor * maxDeflection * opacityVal.current;
                xWarped += pushX;
                yWarped += pushY;
              }
              dAttr += ` L ${xWarped} ${yWarped}`;
            }
            pathEl.setAttribute("d", dAttr);
          } else {
            // Straight vertical lines
            pathEl.setAttribute("d", `M ${xBase} 0 L ${xBase} ${h}`);
          }
        }
      }

      // B. Warp Horizontal Grid Lines (Localized 3D Spherical Lens)
      const hCount = Math.floor(h / lineSpacing) + 1;
      for (let j = 0; j < hCount; j++) {
        const yBase = j * lineSpacing;
        const pathEl = hLinesRef.current[j];
        if (pathEl) {
          const dy = yBase - mY;
          
          // Performance optimization: only compute local segments if within radius
          if (Math.abs(dy) < R && opacityVal.current > 0.01) {
            const segments = 16;
            let dAttr = `M 0 ${yBase}`;
            for (let k = 1; k <= segments; k++) {
              const xBase = k * (w / segments);
              const dx = xBase - mX;
              const dist = Math.sqrt(dx * dx + dy * dy);
              let xWarped = xBase;
              let yWarped = yBase;

              if (dist < R) {
                const factor = Math.pow(1 - dist / R, 2);
                const distance = Math.max(dist, 0.1);
                // Push points outwards away from cursor
                const pushX = (dx / distance) * factor * maxDeflection * opacityVal.current;
                const pushY = (dy / distance) * factor * maxDeflection * opacityVal.current;
                xWarped += pushX;
                yWarped += pushY;
              }
              dAttr += ` L ${xWarped} ${yWarped}`;
            }
            pathEl.setAttribute("d", dAttr);
          } else {
            // Straight horizontal lines
            pathEl.setAttribute("d", `M 0 ${yBase} L ${w} ${yBase}`);
          }
        }
      }

      // C. Render and Warp the Slithering Glowing Liquid Gooey Worm Nodes
      const time = Date.now() * 0.003;
      const breathing = Math.sin(time) * 1.5; // gentle breathing pulse when still

      for (let i = 0; i < nodes.current.length; i++) {
        const circleEl = nodeRefs.current[i];
        if (circleEl) {
          if (opacityVal.current > 0.01) {
            const cx = nodes.current[i].x;
            const cy = nodes.current[i].y;
            
            // Dynamic scale formula based on velocity and breathing
            const baseRadius = 24 - i * 3.5;
            const speedFactor = Math.min(velocity.current * 0.04, 0.5);
            // Worm shrinks & stretches when moving fast, expands & breathes when still
            const dynamicRadius = (baseRadius + breathing) * (1 - speedFactor * 0.35);

            circleEl.setAttribute("cx", cx);
            circleEl.setAttribute("cy", cy);
            circleEl.setAttribute("r", Math.max(dynamicRadius, 2));
            circleEl.setAttribute("opacity", opacityVal.current);
          } else {
            circleEl.setAttribute("opacity", 0);
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [dimensions, isInside, isMoving]);

  const handleMouseMove = (event) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    targetX.current = event.clientX - rect.left;
    targetY.current = event.clientY - rect.top;

    setIsMoving(true);
    setIsInside(true);

    // Fade into breathing rest state when pointer is static
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsMoving(false);
    }, 180); // smooth rest transition after 180ms
  };

  const handleMouseEnter = (event) => {
    setIsInside(true);
    if (!sectionRef.current) return;
    
    // Initialize coordinate nodes exactly under the entry point
    const rect = sectionRef.current.getBoundingClientRect();
    const entryX = event.clientX - rect.left;
    const entryY = event.clientY - rect.top;
    
    targetX.current = entryX;
    targetY.current = entryY;
    
    nodes.current.forEach((node) => {
      node.x = entryX;
      node.y = entryY;
    });
  };

  const handleMouseLeave = () => {
    setIsInside(false);
    setIsMoving(false);
    velocity.current = 0;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const vCount = Math.floor(dimensions.width / lineSpacing) + 1;
  const hCount = Math.floor(dimensions.height / lineSpacing) + 1;

  return (
    <section
      ref={sectionRef}
      className={styles.ctaSection}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* SVG Warp Grid and Slithering Worm Overlay */}
      <svg className={styles.ctaSectionSvg}>
        <defs>
          {/* Liquid Gooey Metaball & Plasma Shimmer Filter */}
          <filter id="liquid-worm" filterUnits="userSpaceOnUse" x="-10%" y="-10%" width="120%" height="120%">
            {/* Gooey Metaball Core */}
            <feGaussianBlur in="SourceGraphic" stdDeviation="6.5" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8" result="goo" />
            
            {/* Dynamic Fractal Plasma Noise Shimmer */}
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" result="noise" />
            <feDisplacementMap in="goo" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G" result="displaced" />
            
            {/* Outer Glow & Core Compositing */}
            <feGaussianBlur in="displaced" stdDeviation="4.5" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="displaced" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Core Spark Taper Gradient */}
          <linearGradient id="worm-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#b28ee6" />
          </linearGradient>
        </defs>

        {/* Dynamic Vertical Grid Lines */}
        {Array.from({ length: vCount }).map((_, i) => (
          <path
            key={`v-${i}`}
            ref={(el) => (vLinesRef.current[i] = el)}
            className={styles.gridLine}
          />
        ))}

        {/* Dynamic Horizontal Grid Lines */}
        {Array.from({ length: hCount }).map((_, j) => (
          <path
            key={`h-${j}`}
            ref={(el) => (hLinesRef.current[j] = el)}
            className={styles.gridLine}
          />
        ))}

        {/* Combined Liquid Gooey Slithering Worm Nodes */}
        <g filter="url(#liquid-worm)">
          {Array.from({ length: 5 }).map((_, i) => (
            <circle
              key={`node-${i}`}
              ref={(el) => (nodeRefs.current[i] = el)}
              className={styles.wormNode}
              fill="url(#worm-gradient)"
            />
          ))}
        </g>
      </svg>

      <h2 className={styles.h2}>Ready to transform your business?</h2>
      <p className={styles.p}>Let's build something beautiful and scalable together.</p>
      <Link href="/contact" className={styles.button}>
        Get in touch &rarr;
      </Link>
    </section>
  );
}

