'use client';
import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useState,
  useRef,
  useCallback,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Fingerprint, Globe2 } from 'lucide-react';
import { useReducedEffects } from '@/components/motion-preferences';
import { earth, ridges, rotation, type Cloud, type Scene } from './orbit-data';

const Stage = lazy(() => import('./orbit-webgl'));
class Boundary extends Component<
  { children: ReactNode; failed: () => void },
  { fault: boolean }
> {
  state = { fault: false };
  static getDerivedStateFromError() {
    return { fault: true };
  }
  componentDidCatch() {
    this.props.failed();
  }
  render() {
    return this.state.fault ? null : this.props.children;
  }
}
// Keep the map rotatable even on browsers without WebGL 2.
function MapCanvas({ cloud, steering, paused, light }: Scene) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    const { xyz, style } = cloud;
    let last = 0,
      raf = 0;
    function draw(now: number) {
      if (!ctx) return;
      if (!paused) raf = requestAnimationFrame(draw);
      if (last && now - last < 34) return;
      if (!paused && !steering.dragging)
        steering.time += Math.min(0.06, (now - last) / 1000);
      last = now;
      const [rx, ry] = rotation(steering, true),
        a = Math.cos(rx),
        b = Math.sin(rx),
        c = Math.cos(ry),
        d = Math.sin(ry);
      ctx.clearRect(0, 0, 840, 840);
      let grad = ctx.createLinearGradient(120, 120, 720, 720);
      grad.addColorStop(0, light ? '#1574b9' : '#4ef9ff');
      grad.addColorStop(0.55, light ? '#4337ab' : '#83a2ff');
      grad.addColorStop(1, light ? '#9421ab' : '#d774ff');
      ctx.fillStyle = grad;
      for (let i = 0; i < xyz.length; i += 3) {
        const x = xyz[i] * c + xyz[i + 2] * d,
          z = xyz[i + 2] * c - xyz[i] * d,
          y = xyz[i + 1] * a - z * b;
        if (z * a + xyz[i + 1] * b < 0) continue;
        const pulse = style[i + 2]
          ? Math.max(
              0,
              Math.cos(style[i + 2] * Math.PI * 2 - steering.time * 2),
            ) ** 12
          : 0;
        const s = style[i + 1] * 1.52 + 6 * pulse;
        ctx.globalAlpha = Math.min(1, style[i] + pulse);
        ctx.fillRect(420 + x * 420 - s / 2, 420 - y * 420 - s / 2, s, s);
      }
    }
    draw(performance.now());
    return () => cancelAnimationFrame(raf);
  });
  return <canvas width={840} height={840} ref={ref} />;
}
export default function Orbit({ light }: { light: boolean }) {
  const reduced = useReducedEffects();
  const root = useRef<HTMLDivElement>(null);
  const [visible, show] = useState(false);
  const [mode, setMode] = useState<'checking' | 'webgl' | 'basic'>('checking');
  const [ready, loaded] = useState(false);
  const [globe, choose] = useState(false);
  const [print, setPrint] = useState<Cloud>(),
    [map, setMap] = useState<Cloud>();
  const [error, setError] = useState(false);
  const [, redraw] = useState(0);
  const control = useRef({ x: 0, y: 0, angle: 0, dragging: false, time: 0 });
  const drag = useRef(0);
  const failed = useCallback(() => setMode('basic'), []);
  const complete = useCallback(() => loaded(true), []);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      show(entry.isIntersecting),
    );
    observer.observe(root.current!);
    let alive = true;
    const probe = document.createElement('canvas');
    let gl;
    try {
      gl = probe.getContext('webgl2');
    } catch {}
    if (gl) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      setMode('webgl');
      ridges()
        .then((v) => {
          if (alive) setPrint(v);
        })
        .catch(failed);
    } else failed();
    earth()
      .then((v) => {
        if (alive) setMap(v);
      })
      .catch(() => setError(true));
    return () => {
      observer.disconnect();
      alive = false;
    };
  }, [failed]);
  const cloud = globe ? map : print,
    paused = reduced || !visible;
  const webgl = mode === 'webgl';
  function select(next: boolean) {
    choose(next);
    control.current.x = control.current.y = 0;
    control.current.dragging = false;
  }
  return (
    <div className="orbital" ref={root} data-globe={globe}>
      <div
        className="sphere"
        role="img"
        aria-label={
          globe
            ? 'Illustrative network globe. Drag to rotate, or use the left and right arrow keys.'
            : 'Interactive digital fingerprint'
        }
        tabIndex={globe ? 0 : undefined}
        onKeyDown={(e) => {
          if (globe && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
            control.current.angle += e.key === 'ArrowLeft' ? -0.36 : 0.36;
            redraw((x) => x + 1);
          }
        }}
        onPointerDown={(e) => {
          if (!globe) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          control.current.dragging = true;
          drag.current = e.clientX;
        }}
        onPointerMove={(e) => {
          const s = control.current;
          if (s.dragging) {
            s.angle += (e.clientX - drag.current) * 0.012;
            drag.current = e.clientX;
            if (paused) redraw((x) => x + 1);
          }
          if (!reduced) {
            const r = e.currentTarget.getBoundingClientRect();
            s.x = (2 * (e.clientX - r.left)) / r.width - 1;
            s.y = (2 * (e.clientY - r.top)) / r.height - 1;
            if (!webgl && !globe) {
              e.currentTarget.style.setProperty('--ry', s.x * 15 + 'deg');
              e.currentTarget.style.setProperty('--rx', -s.y * 12 + 'deg');
            }
          }
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.removeProperty('--ry');
          e.currentTarget.style.removeProperty('--rx');
          control.current.x = control.current.y = 0;
        }}
        onLostPointerCapture={() => {
          control.current.dragging = false;
        }}
      >
        <div className="tracks" aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="scene biometric">
          {(!webgl || !ready || !cloud) &&
            (!globe ? (
              <img
                className="relief"
                src="/images/ridges.webp"
                width="580"
                height="494"
                alt=""
                fetchPriority="high"
              />
            ) : map ? (
              <MapCanvas
                cloud={map}
                globe
                light={light}
                paused={paused}
                steering={control.current}
              />
            ) : null)}
          {webgl && cloud && (
            <Boundary failed={failed}>
              <Suspense fallback={null}>
                <Stage
                  cloud={cloud}
                  light={light}
                  globe={globe}
                  paused={paused}
                  steering={control.current}
                  ready={complete}
                  failed={failed}
                />
              </Suspense>
            </Boundary>
          )}
        </div>
        {!globe && <div className="sweep" aria-hidden />}
        <AnimatePresence>
          {!reduced && (
            <motion.div
              className="burst"
              key={String(globe)}
              initial={{ opacity: 0.45, scale: 0.45 }}
              animate={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
            />
          )}
        </AnimatePresence>
      </div>
      <div className="views" role="group" aria-label="3D view">
        {['Fingerprint', 'Globe'].map((name, i) => (
          <button
            key={name}
            aria-pressed={globe === !!i}
            onClick={() => select(!!i)}
            disabled={!!i && !map}
            title={
              i
                ? error
                  ? 'Map unavailable'
                  : 'Drag the globe to rotate'
                : 'Fingerprint'
            }
          >
            {globe === !!i && (
              <motion.span
                layoutId="scene-tab"
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
            {i ? <Globe2 /> : <Fingerprint />}
            <b>{name}</b>
          </button>
        ))}
      </div>
    </div>
  );
}
