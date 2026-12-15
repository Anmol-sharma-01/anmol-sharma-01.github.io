'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import type { Season } from '@/app/season-theme';

// Repeatable positions give the static render and hydrated page the same sky.
// Each track starts midway through its flight so switching seasons is immediate.
const counts = { winter: 76, spring: 37, autumn: 31, summer: 51 };
function tracks(season: Season) {
  let seed = 117;
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  return Array.from({ length: counts[season] }, (_, i) => {
    const phase = (0.236 + i * 0.265443 + random() * 0.061) % 1;
    const speed = random();
    const duration =
      (season === 'winter' ? 9 : season === 'summer' ? 15 : 12) + speed * 11;
    const depth = 1 - speed * 0.64;
    const motif =
      season === 'winter'
        ? i % 4 === 0
          ? 'flake'
          : 'snow'
        : season === 'autumn'
          ? i % 3 === 1
            ? 'birch'
            : 'maple'
          : season === 'spring'
            ? i % 3 === 0
              ? 'bloom'
              : 'petal'
            : i % 9 === 0
              ? 'butterfly'
              : 'firefly';
    const size = {
      snow: 5,
      flake: 28,
      birch: 23,
      maple: 34,
      bloom: 29,
      petal: 19,
      firefly: 7,
      butterfly: 31,
    }[motif];
    const style = {
      '--x': ((i * 61.803 + random() * 7 + 1) % 100).toFixed(2) + '%',
      '--size': (size * depth).toFixed(2) + 'px',
      '--flight': duration.toFixed(2) + 's',
      '--delay': (-phase * duration).toFixed(2) + 's',
      '--wind': (random() * 11 - 5.5).toFixed(2) + 'vw',
      '--turn': Math.round(random() * 360) + 'deg',
      '--flutter': (2.5 + random() * 4).toFixed(2) + 's',
      '--alpha': (0.42 + depth * 0.46).toFixed(2),
    } as CSSProperties;
    return { motif, style };
  });
}
const skies = {
  winter: tracks('winter'),
  spring: tracks('spring'),
  summer: tracks('summer'),
  autumn: tracks('autumn'),
};
function Shapes({ season }: { season: Season }) {
  return (
    <svg width="0" height="0" className="weather-symbols" aria-hidden="true">
      <defs>
        {season === 'winter' && (
          <symbol id="flake" viewBox="-16 -16 32 32">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <path
                key={angle}
                d="M0 0V-15 M-4 -11L0 -7 4 -11 M-2 -5L0 -3 2 -5"
                transform={'rotate(' + angle + ')'}
                stroke="currentColor"
                fill="none"
                strokeWidth="1.65"
                strokeLinecap="round"
              />
            ))}
          </symbol>
        )}
        {season === 'autumn' && (
          <>
            <symbol id="maple" viewBox="0 0 40 42">
              <path
                d="M20 0l4 9 5-3-2 12 6-6 1 4 6-1-3 8 3 1-11 8 2 4-10-2-1 8h-1v-8L9 36l2-4L0 24l3-1-3-8 6 1 1-4 6 6L11 6l5 3Z"
                fill="currentColor"
              />
              <path
                d="M20 2V34L9 36l2-4L0 24l3-1-3-8 6 1 1-4 6 6L11 6l5 3Z"
                fill="#78240a"
                opacity=".24"
              />
              <path
                d="M20 39V8m-13 12 13 10 13-10M15 14l5 9 5-9"
                fill="none"
                stroke="#702406"
                opacity=".53"
              />
            </symbol>
            <symbol id="birch" viewBox="0 0 26 40">
              <path d="M21 1C7 6-4 15 6 33Q30 30 21 1Z" fill="currentColor" />
              <path
                d="M3 39Q12 17 20 4M7 30l-2-11M11 21l9-5"
                fill="none"
                stroke="#783509"
                strokeWidth="1.1"
              />
            </symbol>
          </>
        )}
        {season === 'spring' && (
          <>
            <symbol id="bloom" viewBox="-18 -18 36 36">
              {[0, 72, 144, 216, 288].map((angle) => (
                <path
                  key={angle}
                  d="M0 1C-10-5-8-17-2-17L0-14 2-17C8-17 10-5 0 1Z"
                  transform={'rotate(' + angle + ')'}
                  fill="currentColor"
                  stroke="#da6693"
                  strokeWidth=".6"
                />
              ))}
              <circle r="3.7" fill="#ffc971" />
            </symbol>
            <symbol id="petal" viewBox="0 0 24 30">
              <path
                d="M5 29Q-7 9 14 0L15 5 22 2Q27 23 5 29Z"
                fill="currentColor"
              />
              <path
                d="M5 29Q-7 9 14 0L15 5Q9 14 5 29Z"
                fill="#eb6a99"
                opacity=".4"
              />
            </symbol>
          </>
        )}
        {season === 'summer' && (
          <symbol id="butterfly" viewBox="0 0 40 34">
            <path
              d="M20 18Q18 4 2 1Q-1 14 10 18Q1 25 10 32Q19 32 20 20Q21 32 30 32Q39 25 30 18Q41 14 38 1Q22 4 20 18"
              fill="currentColor"
              stroke="#ba660f"
            />
            <path
              d="M20 27V14L16 6M20 14L24 6"
              stroke="#975315"
              strokeWidth="1.5"
              fill="none"
            />
          </symbol>
        )}
      </defs>
    </svg>
  );
}
export function SeasonalBackground({
  season,
  paused,
}: {
  season: Season;
  paused: boolean;
}) {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const update = () => setHidden(document.hidden);
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  return (
    <div
      key={season}
      className={'seasonal-background weather-' + season}
      data-paused={paused || hidden}
      aria-hidden="true"
    >
      <Shapes season={season} />
      {season === 'summer' && (
        <div className="summer-sun">
          <i />
        </div>
      )}
      <div className="weather-particles">
        {skies[season].map(({ style, motif }, index) => (
          <span
            className={'weather-particle ' + motif}
            style={style}
            key={index}
          >
            {motif === 'snow' || motif === 'firefly' ? (
              <i />
            ) : (
              <svg>
                <use href={'#' + motif} />
              </svg>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
