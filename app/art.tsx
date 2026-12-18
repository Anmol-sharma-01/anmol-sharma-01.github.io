'use client';
export function Aurora() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 640"
      preserveAspectRatio="none"
      className="aurora"
    >
      <defs>
        <linearGradient id="tide">
          <stop offset=".02" stopColor="var(--second)" stopOpacity="0" />
          <stop offset=".43" stopColor="var(--second)" stopOpacity=".54" />
          <stop offset=".65" stopColor="#678fff" stopOpacity=".1" />
          <stop offset=".81" stopColor="var(--primary)" stopOpacity=".21" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity=".84" />
        </linearGradient>
      </defs>
      {[0, 1].map((n) => (
        <g
          key={n}
          stroke="url(#tide)"
          fill="none"
          strokeWidth={n ? 1.2 : 0.72}
          opacity={n ? 0.29 : 0.64}
        >
          {Array.from({ length: n ? 13 : 30 }, (_, i) => {
            const t = i / (n ? 12 : 29);
            return (
              <path
                key={i}
                opacity={(0.24 + 0.49 * Math.sin(t * Math.PI)).toFixed(4)}
                d={
                  n
                    ? 'M -100 510 C 650 ' +
                      (690 - t * 210) +
                      ' 884 ' +
                      (180 + t * 258) +
                      ' 1560 ' +
                      (476 - 208 * t)
                    : 'M -120 ' +
                      (520 - 170 * t) +
                      ' C 610 ' +
                      (760 - t * 270) +
                      ' 674 ' +
                      (275 + 275 * t) +
                      ' 955 ' +
                      (392 + 20 * t) +
                      ' S 1326 ' +
                      (560 - t * 309) +
                      ' 1600 ' +
                      (61 + 370 * t)
                }
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}
const paths = Array.from({ length: 18 }, (_, i) => i);
const hex = (r: number, cx = 0, cy = 0) =>
  Array.from({ length: 6 }, (_, i) =>
    [cx + r * Math.sin((i * Math.PI) / 3), cy + r * Math.cos((i * Math.PI) / 3)]
      .map((value) => value.toFixed(3))
      .join(','),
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
                  x = +(Math.cos(a) * r).toFixed(3),
                  y = +(Math.sin(a) * r * 0.52).toFixed(3);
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
