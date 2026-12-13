import { useRef, useState, type ReactNode, type CSSProperties } from 'react';
import { useReducedMotion } from '@/hooks/useMotion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export default function TiltCard({ children, className = '', glowColor = 'rgba(139,92,246,0.25)' }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hover: false });
  const reduced = useReducedMotion();

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
      hover: true,
    });
  };

  const onLeave = () => setTilt((t) => ({ ...t, rx: 0, ry: 0, hover: false }));

  const style: CSSProperties = reduced
    ? {}
    : {
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) ${tilt.hover ? 'translateY(-4px) scale(1.015)' : ''}`,
        transition: tilt.hover ? 'transform 0.08s ease-out' : 'transform 0.35s ease-out',
        transformStyle: 'preserve-3d',
      };

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      style={style}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {!reduced && tilt.hover && (
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, ${glowColor}, transparent 65%)`,
          }}
        />
      )}
      <div style={{ transform: 'translateZ(24px)' }}>{children}</div>
    </div>
  );
}
