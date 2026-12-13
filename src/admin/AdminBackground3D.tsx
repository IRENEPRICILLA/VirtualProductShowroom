import { useParallax, useReducedMotion } from '@/hooks/useMotion';

interface Element {
  className: string;
  style: React.CSSProperties;
}

function Ring({
  size,
  color,
  top,
  left,
  duration,
  depth,
  parallax,
  delay = 0,
}: {
  size: number;
  color: string;
  top: string;
  left: string;
  duration: number;
  depth: number;
  parallax: { x: number; y: number };
  delay?: number;
}) {
  return (
    <div
      className="absolute"
      style={{
        top,
        left,
        width: size,
        height: size,
        transform: `translate3d(${parallax.x * depth}px, ${parallax.y * depth}px, 0)`,
        transition: 'transform 0.4s ease-out',
      }}
    >
      <div
        className="animate-spin rounded-full border-[3px]"
        style={{
          width: size,
          height: size,
          borderColor: color,
          borderStyle: 'dashed',
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        }}
      />
    </div>
  );
}

function Sphere({
  size,
  gradient,
  top,
  left,
  duration,
  depth,
  parallax,
}: {
  size: number;
  gradient: string;
  top: string;
  left: string;
  duration: number;
  depth: number;
  parallax: { x: number; y: number };
}) {
  return (
    <div
      className="absolute"
      style={{
        top,
        left,
        width: size,
        height: size,
        transform: `translate3d(${parallax.x * depth}px, ${parallax.y * depth}px, 0)`,
        transition: 'transform 0.4s ease-out',
      }}
    >
      <div
        className="animate-float h-full w-full rounded-full blur-[1px]"
        style={{
          background: gradient,
          animationDuration: `${duration}s`,
          boxShadow: '0 0 60px rgba(139, 92, 246, 0.25)',
        }}
      />
    </div>
  );
}

export default function AdminBackground3D() {
  const parallax = useParallax();
  const reduced = useReducedMotion();

  const elements: Element[] = [];
  void elements;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ perspective: '1000px' }}
    >
      {/* Aurora gradient wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 15% 20%, rgba(59,130,246,0.20), transparent 60%), radial-gradient(ellipse 50% 45% at 85% 15%, rgba(217,70,239,0.16), transparent 60%), radial-gradient(ellipse 55% 50% at 75% 85%, rgba(34,211,238,0.15), transparent 60%), radial-gradient(ellipse 45% 40% at 25% 85%, rgba(139,92,246,0.18), transparent 60%)',
        }}
      />

      {!reduced && (
        <>
          {/* Rotating rings */}
          <Ring size={420} color="rgba(59,130,246,0.22)" top="-8%" left="55%" duration={48} depth={18} parallax={parallax} />
          <Ring size={260} color="rgba(217,70,239,0.22)" top="58%" left="-6%" duration={36} depth={26} parallax={parallax} delay={3} />
          <Ring size={160} color="rgba(34,211,238,0.25)" top="65%" left="72%" duration={24} depth={34} parallax={parallax} delay={1.5} />
          <Ring size={110} color="rgba(139,92,246,0.28)" top="12%" left="8%" duration={18} depth={40} parallax={parallax} delay={0.5} />

          {/* Floating gradient spheres */}
          <Sphere
            size={90}
            gradient="linear-gradient(135deg, #60a5fa, #8b5cf6)"
            top="18%"
            left="70%"
            duration={9}
            depth={30}
            parallax={parallax}
          />
          <Sphere
            size={56}
            gradient="linear-gradient(135deg, #22d3ee, #3b82f6)"
            top="70%"
            left="18%"
            duration={7}
            depth={44}
            parallax={parallax}
          />
          <Sphere
            size={38}
            gradient="linear-gradient(135deg, #d946ef, #8b5cf6)"
            top="38%"
            left="42%"
            duration={11}
            depth={52}
            parallax={parallax}
          />
          <Sphere
            size={24}
            gradient="linear-gradient(135deg, #f0abfc, #22d3ee)"
            top="48%"
            left="88%"
            duration={6}
            depth={60}
            parallax={parallax}
          />

          {/* Tilted glass grid plane, slowly rotating in 3D */}
          <div
            className="absolute left-1/2 top-1/2 h-[160%] w-[160%] -translate-x-1/2 -translate-y-1/2 opacity-[0.05]"
            style={{
              transform: `translate(-50%, -50%) rotateX(62deg) rotateZ(${parallax.x * 4}deg)`,
              transition: 'transform 0.6s ease-out',
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              transformStyle: 'preserve-3d',
              animation: 'spin-slow 90s linear infinite',
            }}
          />
        </>
      )}
    </div>
  );
}
