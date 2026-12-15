'use client';
import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedEffects } from '@/components/motion-preferences';

export function Signature() {
  const reduce = useReducedEffects();
  const canvas = useRef<HTMLCanvasElement>(null);
  const mx = useMotionValue(0),
    my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 80, damping: 17 }),
    y = useSpring(my, { stiffness: 80, damping: 17 });
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext('2d');
    if (!ctx) return;
    const points = Array.from({ length: 360 }, () => ({
      x: Math.random() * 900,
      y: Math.random() * 630,
      r: 0.3 + Math.random() ** 3 * 1.55,
      s: Math.random() * 6,
    }));
    let raf = 0,
      prev = 0,
      visible = false;
    function frame(time: number) {
      if (!ctx) return;
      if (time - prev > 32 || !prev) {
        prev = time;
        ctx.clearRect(0, 0, 900, 630);
        for (const p of points) {
          const u = p.s + 0.0005 * time;
          ctx.globalAlpha = 0.44 + 0.31 * Math.sin(u * 1.7);
          ctx.fillStyle =
            p.x < 420 ? '#7bcaff' : p.x < 620 ? '#889dff' : '#b49bff';
          ctx.beginPath();
          ctx.arc(
            p.x + 6 * Math.sin(u),
            p.y + 12 * Math.cos(u),
            p.r,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
      }
      if (!reduce && visible && !document.hidden)
        raf = requestAnimationFrame(frame);
    }
    function restart() {
      cancelAnimationFrame(raf);
      if (visible) frame(performance.now());
    }
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      restart();
    });
    observer.observe(el);
    document.addEventListener('visibilitychange', restart);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', restart);
    };
  }, [reduce]);
  return (
    <div
      className="bio-art"
      aria-hidden="true"
      onPointerMove={(e) => {
        if (reduce || e.pointerType === 'touch') return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 32);
        my.set(((e.clientY - r.top) / r.height - 0.5) * 30);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <canvas width="900" height="630" ref={canvas} />
      <div className="scope">
        {[0, 1, 2, 3].map((i) => (
          <i key={i} />
        ))}
      </div>
      <motion.div
        className="biometric"
        style={{ x: reduce ? 0 : x, y: reduce ? 0 : y }}
      >
        <img
          src="/images/ridges.webp"
          fetchPriority="high"
          alt=""
          width="680"
          height="580"
        />
        <div className="highlight" />
      </motion.div>
      <div className="beam" />
    </div>
  );
}
const paths = Array.from({ length: 18 }, (_, i) => i);
const hex = (r: number, cx = 0, cy = 0) =>
  Array.from({ length: 6 }, (_, i) =>
    [
      cx + r * Math.sin((i * Math.PI) / 3),
      cy + r * Math.cos((i * Math.PI) / 3),
    ].join(','),
  ).join(' ');
export function Artwork({ id }: { id: string }) {
  const scale = id === 'ai' ? 0.9 : 1;
  return (
    <div className={'cover ' + id} aria-hidden="true">
      <svg
        viewBox="-230 -105 460 210"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g className="hologram" transform={'scale(' + scale + ')'}>
          {id === 'ai' && (
            <g>
              {[0, 90, 180, 270].map((a) => (
                <g key={a} transform={'scale(1 .57) rotate(' + (a + 45) + ')'}>
                  {paths.slice(0, 12).map((i) => (
                    <g
                      key={i}
                      transform={'translate(' + (i - 5.5) * 11 + ' 0)'}
                    >
                      <path
                        opacity={i % 2 ? 0.8 : 0.4}
                        d={
                          'M0 68v' +
                          (25 + (i % 4) * 10) +
                          ' l' +
                          (i - 5) * 7 +
                          ' 44v190'
                        }
                      />
                      <circle
                        cy={82 + (i % 4) * 10}
                        r="2.5"
                        fill="currentColor"
                      />
                    </g>
                  ))}
                </g>
              ))}
              {[22, 16, 9, 0].map((d) => (
                <path
                  key={d}
                  d="M-109 0 0 -62 109 0 0 62Z"
                  fill="var(--deep)"
                  transform={'translate(0 ' + d + ')'}
                />
              ))}
              <path
                d="M-94 0 0 -53 94 0 0 53Z"
                fill="currentColor"
                fillOpacity=".14"
              />
              <text
                transform="matrix(1 .56 -1 .56 0 0)"
                fontFamily="Arial"
                fontWeight="700"
                fontSize="56"
                x="-29"
                y="19"
                stroke="none"
                fill="white"
              >
                AI
              </text>
            </g>
          )}
          {id === 'slidetrap' && (
            <g>
              {paths.map((i) => {
                const a = i * 2.4,
                  r = 106 + i * 6,
                  x = Math.cos(a) * r,
                  y = Math.sin(a) * r * 0.52;
                return (
                  <g key={i}>
                    <path
                      d={
                        'M0 0L' +
                        x +
                        ' ' +
                        y +
                        'l' +
                        (x > 0 ? 100 : -100) +
                        ' ' +
                        ((i % 3) - 1) * 50
                      }
                      opacity=".46"
                    />
                    <circle
                      cx={x}
                      cy={y}
                      r={i % 4 ? 2 : 4}
                      fill="currentColor"
                    />
                  </g>
                );
              })}
              <g transform="rotate(-12) translate(-4 8)">
                {[10, 5, 0].map((d) => (
                  <rect
                    key={d}
                    x="-70"
                    y={-46 + d}
                    width="140"
                    height="92"
                    rx="9"
                    fill="var(--deep)"
                  />
                ))}
                <path
                  d="M-68 -40 0 9 68 -40M-66 44 -15 -2M66 44 15 -2"
                  strokeWidth="2"
                />
                <path
                  d="M-68 -40 0 9 68 -40Z"
                  fill="currentColor"
                  opacity=".18"
                />
              </g>
              <g transform="translate(54 33)">
                <circle r="27" fill="var(--deep)" strokeWidth="2" />
                <path d="M0 -13V4M0 13v.4" strokeWidth="5" stroke="#fff" />
              </g>
            </g>
          )}
          {id === 'ryuk' && (
            <g transform="rotate(-13)">
              {Array.from({ length: 9 }, (_, a) => a - 4).map((a) =>
                Array.from({ length: 5 }, (_, b) => b - 2).map((b) => {
                  const x = 60.62 * (a + b / 2),
                    y = b * 52.5;
                  return (
                    <g
                      key={a + '-' + b}
                      transform={'translate(' + x + ' ' + y + ')'}
                      opacity={Math.max(0.1, 1 - Math.hypot(x, y) / 218)}
                    >
                      <polygon
                        points={hex(33)}
                        fill="currentColor"
                        fillOpacity={0.06 + (Math.abs(a + b) % 4) * 0.06}
                      />
                      <polygon points={hex(29)} opacity=".6" />
                      <circle cy="33" r="2" fill="currentColor" />
                    </g>
                  );
                }),
              )}
              <g transform="scale(1.45)">
                <polygon points={hex(34)} fill="var(--deep)" />
                <rect x="-12" y="-3" width="24" height="18" rx="3" />
                <path
                  d="M-8 -4v-5a8 8 0 0 1 16 0v5M0 4v4"
                  strokeWidth="2"
                  stroke="white"
                />
              </g>
            </g>
          )}
          {id === 'cloud' && (
            <g>
              {[...paths, ...paths.map((n) => n + 18)].map((i) => (
                <path
                  key={i}
                  d="M-52 29a29 29 0 0 1 -2 -58a46 46 0 0 1 88 -6a33 33 0 0 1 8 64Z"
                  transform={
                    'translate(' + (i * 0.7 - 8) + ' ' + (20 - i * 0.7) + ')'
                  }
                  fill="var(--deep)"
                  fillOpacity=".25"
                  opacity={0.4 + i / 62}
                />
              ))}
              {[88, 117, 152, 198].map((r) => (
                <ellipse key={r} rx={r} ry={r * 0.29} cy="25" opacity=".5" />
              ))}
            </g>
          )}
          {id === 'apt' &&
            paths
              .concat(paths.map((n) => n + 18))
              .map((i) => (
                <path
                  key={i}
                  opacity={0.2 + i / 48}
                  d={
                    'M-240 ' +
                    (i - 30) +
                    ' C-120 ' +
                    (i * 7 - 200) +
                    ' -90 ' +
                    (160 - i * 8) +
                    ' -20 ' +
                    (i * 3 - 45) +
                    ' S60 ' +
                    (i * 9 - 154) +
                    ' 120 0 S200 ' +
                    (i * 5 - 80) +
                    ' 260 20'
                  }
                />
              ))}
          {id === 'toolkit' && (
            <g>
              {paths.map((i) => (
                <polygon
                  key={i}
                  points="-84,6 0,-39 84,6 0,51"
                  transform={'translate(0 ' + (i * 3 - 8) + ')'}
                  opacity=".35"
                />
              ))}
              <path
                d="M0 -81 Q25 -58 60 -55V-24Q60 27 0 55Q-60 27 -60 -24V-55Q-25 -58 0 -81Z"
                fill="var(--deep)"
                strokeWidth="2"
              />
              <path d="M-25 -16 -7 1 27 -35" stroke="white" strokeWidth="5" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
