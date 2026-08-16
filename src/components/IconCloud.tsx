import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useAnimation } from "motion/react";

interface IconCloudProps {
  images: string[];
  radius?: number;
}

interface IconPosition {
  x: number;
  y: number;
  z: number;
  scale: number;
  opacity: number;
  id: number;
  src: string;
}

export const IconCloud: React.FC<IconCloudProps> = ({ images, radius: baseRadius = 200 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [effectiveRadius, setEffectiveRadius] = useState(baseRadius);
  const controls = useAnimation();

  // Measure container and clamp radius so icons don't overflow on mobile
  const updateRadius = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    const maxRadius = Math.min(width, height) / 2.8; // leave room for icon size
    setEffectiveRadius(Math.min(baseRadius, maxRadius));
  }, [baseRadius]);

  useEffect(() => {
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, [updateRadius]);

  const icons = useMemo(() => {
    return images.map((src, i) => {
      const phi = Math.acos(-1 + (2 * i) / images.length);
      const theta = Math.sqrt(images.length * Math.PI) * phi;
      return { phi, theta, src, id: i };
    });
  }, [images]);

  useEffect(() => {
    let animationFrameId: number;
    const animate = () => {
      setRotation((prev) => ({
        x: prev.x + 0.005,
        y: prev.y + 0.005,
      }));
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const positionedIcons = useMemo(() => {
    return icons.map((icon) => {
      // Rotation around Y axis
      let x = effectiveRadius * Math.sin(icon.phi) * Math.cos(icon.theta + rotation.y);
      let z = effectiveRadius * Math.sin(icon.phi) * Math.sin(icon.theta + rotation.y);
      let y = effectiveRadius * Math.cos(icon.phi);

      // Rotation around X axis
      const cosX = Math.cos(rotation.x);
      const sinX = Math.sin(rotation.x);
      const newY = y * cosX - z * sinX;
      const newZ = y * sinX + z * cosX;

      y = newY;
      z = newZ;

      // Projection and depth effects
      const depth = (z + effectiveRadius) / (2 * effectiveRadius); // 0 to 1
      const scale = 0.5 + depth * 0.8;
      const opacity = 0.2 + depth * 0.8;

      return {
        ...icon,
        x,
        y,
        z,
        scale,
        opacity,
      };
    });
  }, [icons, rotation, effectiveRadius]);

  // Scale icon size on small screens
  const iconSize = effectiveRadius < 120 ? "w-9 h-9 p-1.5" : "w-12 h-12 p-2";
  const iconOffset = effectiveRadius < 120 ? 18 : 24;

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center" style={{ perspective: 1000 }}>
      <div className="relative" style={{ width: 0, height: 0, overflow: "visible" }}>
        {positionedIcons.map((icon) => (
          <motion.div
            key={icon.id}
            className="absolute flex items-center justify-center"
            style={{
              left: icon.x - iconOffset,
              top: icon.y - iconOffset,
              zIndex: Math.round(icon.z + effectiveRadius),
            }}
            animate={{
              scale: icon.scale,
              opacity: icon.opacity,
            }}
            transition={{ duration: 0.1, ease: "linear" }}
          >
            <div className={`${iconSize} bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 flex items-center justify-center group hover:border-purple-500/50 transition-all duration-300 relative`}>
              <div className="absolute inset-0 bg-purple-500/5 rounded-xl blur-sm group-hover:bg-purple-500/10 transition-colors" />
              <img
                src={icon.src}
                alt="tech icon"
                className="w-full h-full object-contain transition-all duration-300 group-hover:scale-110 relative z-10"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
