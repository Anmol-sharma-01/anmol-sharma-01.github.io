'use client';

import { Leaf, Snowflake, Sun } from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';
import type { Season } from '@/app/season-theme';
import { useReducedEffects } from '@/components/motion-preferences';

// Fixed values keep server/client markup identical and avoid a render-time RNG.
const particles = Array.from({ length: 30 }, (_, index) => ({
  x: (index * 37 + 9) % 100,
  size: 10 + ((index * 7) % 19),
  duration: 19 + ((index * 11) % 23),
  delay: -((index * 17 + 5) % 43),
  drift: -10 + ((index * 7) % 21),
  rotation: (index * 53) % 360,
}));

export function SeasonalBackground({ season }: { season: Season }) {
  const reduce = useReducedEffects();
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const visibilityChanged = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', visibilityChanged);
    return () =>
      document.removeEventListener('visibilitychange', visibilityChanged);
  }, []);

  return (
    <div
      key={season}
      className={`seasonal-background weather-${season}`}
      data-paused={reduce || hidden}
      data-weather={season}
      aria-hidden="true"
    >
      <div className="weather-atmosphere" />
      {season === 'summer' && (
        <div className="summer-sun">
          <div className="sun-halo" />
          <Sun className="sun-rays" strokeWidth={0.65} />
          <div className="sun-disc" />
        </div>
      )}
      <div className="weather-particles">
        {particles.map((particle, index) => (
          <span
            key={index}
            className={`weather-particle particle-variant-${index % 3}`}
            style={
              {
                '--particle-x': `${particle.x}%`,
                '--particle-size': `${season === 'winter' ? 3 + (index % 5) : particle.size}px`,
                '--particle-duration': `${particle.duration}s`,
                '--particle-delay': `${particle.delay}s`,
                '--particle-drift': `${particle.drift}vw`,
                '--particle-rotation': `${particle.rotation}deg`,
              } as CSSProperties
            }
          >
            {season === 'autumn' ? (
              <Leaf className="weather-leaf" strokeWidth={1.2} />
            ) : season === 'winter' && index % 5 === 0 ? (
              <Snowflake className="weather-snowflake" strokeWidth={1.1} />
            ) : (
              <i
                className={
                  season === 'spring' ? 'weather-petal' : 'weather-speck'
                }
              />
            )}
          </span>
        ))}
      </div>
      <div className="weather-horizon" />
    </div>
  );
}
