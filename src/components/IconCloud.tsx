import React, { useEffect, useMemo, useState } from "react";
import { motion, useAnimation } from "framer-motion";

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

export const IconCloud: React.FC<IconCloudProps> = ({ images, radius = 200 }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const controls = useAnimation();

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
      let x = radius * Math.sin(icon.phi) * Math.cos(icon.theta + rotation.y);
      let z = radius * Math.sin(icon.phi) * Math.sin(icon.theta + rotation.y);
      let y = radius * Math.cos(icon.phi);

      // Rotation around X axis
      const cosX = Math.cos(rotation.x);
      const sinX = Math.sin(rotation.x);
      const newY = y * cosX - z * sinX;
      const newZ = y * sinX + z * cosX;

      y = newY;
      z = newZ;

      // Projection and depth effects
      const depth = (z + radius) / (2 * radius); // 0 to 1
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
  }, [icons, rotation, radius]);

  return (
    <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: 1000 }}>
      <div className="relative" style={{ width: 0, height: 0, overflow: "visible" }}>
        {positionedIcons.map((icon) => (
          <motion.div
            key={icon.id}
            className="absolute flex items-center justify-center"
            style={{
              // Offset by half icon size (24px) so icon is centered on its 3D coordinate
              left: icon.x - 24,
              top: icon.y - 24,
              zIndex: Math.round(icon.z + radius),
            }}
            animate={{
              scale: icon.scale,
              opacity: icon.opacity,
            }}
            transition={{ duration: 0.1, ease: "linear" }}
          >
            <div className="w-12 h-12 p-2 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 flex items-center justify-center group hover:border-purple-500/50 transition-all duration-300 relative">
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
