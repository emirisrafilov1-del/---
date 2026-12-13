import { ReactNode, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  scaleOnHover?: number;
  glare?: boolean;
  glareRounded?: string;
}

export function Tilt3D({
  children,
  className = '',
  maxTilt = 7,
  scaleOnHover = 1.015,
  glare = true,
  glareRounded = 'rounded-[24px]',
}: Tilt3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const isHovered = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothHover = useSpring(isHovered, { stiffness: 240, damping: 26 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const scale = useTransform(smoothHover, [0, 1], [1, scaleOnHover]);

  const glareX = useTransform(smoothX, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ['0%', '100%']);
  const glareOpacity = useTransform(smoothHover, [0, 1], [0, 0.24]);
  const glareBackground = useMotionTemplate`radial-gradient(280px circle at ${glareX} ${glareY}, rgba(255, 250, 240, 0.58), transparent 70%)`;

  // Delicate cursor-tracking contour highlight along the 1px outer border
  const contourOpacity = useTransform(smoothHover, [0, 1], [0, 0.85]);
  const contourBackground = useMotionTemplate`radial-gradient(220px circle at ${glareX} ${glareY}, rgba(255, 246, 224, 0.78), rgba(198, 182, 152, 0.35) 36%, transparent 70%)`;

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(normX);
    mouseY.set(normY);
    isHovered.set(1);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    isHovered.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1150 }}
      className={className}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full will-change-transform"
      >
        {children}

        {glare && (
          <>
            <motion.div
              aria-hidden="true"
              style={{
                background: glareBackground,
                opacity: glareOpacity,
              }}
              className={`pointer-events-none absolute inset-0 z-30 ${glareRounded} mix-blend-soft-light`}
            />
            <motion.div
              aria-hidden="true"
              style={{
                background: contourBackground,
                opacity: contourOpacity,
                padding: '1.25px',
                WebkitMask:
                  'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
              className={`pointer-events-none absolute inset-0 z-30 ${glareRounded}`}
            />
          </>
        )}
      </motion.div>
    </div>
  );
}
