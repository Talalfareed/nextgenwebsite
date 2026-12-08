import { ReactNode, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { computePointerTilt } from '../utils/scrollMath';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowOnHover?: boolean;
}

export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 5,
  glowOnHover = true,
}: Tilt3DCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, isHovered: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const next = computePointerTilt(e.clientX, e.clientY, rect, maxTilt);
    setTilt({ rotateX: next.rotateX, rotateY: next.rotateY, isHovered: true });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, isHovered: false });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: '1200px' }}
      className={`relative ${className}`}
    >
      <motion.div
        animate={
          prefersReducedMotion
            ? { rotateX: 0, rotateY: 0, scale: 1 }
            : {
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
                scale: tilt.isHovered ? 1.012 : 1,
              }
        }
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 26,
          mass: 0.6,
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full h-full will-change-transform"
      >
        {children}

        {glowOnHover && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: tilt.isHovered ? 0.24 : 0,
              background:
                'radial-gradient(circle at 30% 25%, rgba(255, 255, 255, 0.9) 0%, rgba(229, 178, 64, 0.16) 45%, transparent 78%)',
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
