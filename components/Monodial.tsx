'use client';

import { useEffect, useState } from 'react';

export function Monodial() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Calculate hour hand angle
  // The hour hand moves 30 degrees per hour (360/12)
  // Plus 0.5 degrees per minute (30/60)
  const hours = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  // For smooth movement, include seconds in calculation
  const hourAngle = (hours * 30) + (minutes * 0.5) + (seconds * (0.5 / 60));

  return (
    <div className="relative w-[600px] h-[600px] rounded-full border-4 border-white/80 bg-black/50 backdrop-blur-sm shadow-2xl">
      {/* Hour markers with numbers */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30) - 90; // Start from 12 o'clock
        const radius = 280;

        return (
          <div
            key={`hour-${i}`}
            className="absolute"
            style={{
              left: '50%',
              top: '50%',
              transform: `translate(-50%, -50%) rotate(${angle + 90}deg)`,
            }}
          >
            {/* Hour marker line */}
            <div
              className="w-1.5 bg-white/90 mx-auto h-8"
              style={{
                position: 'absolute',
                top: -radius,
                left: '50%',
                transform: 'translateX(-50%)',
              }}
            />
            {/* Hour number - smaller */}
            <div
              className="absolute text-white font-mono font-bold text-lg"
              style={{
                top: -radius + 45,
                left: '50%',
                transform: `translateX(-50%) rotate(${-(angle + 90)}deg)`,
              }}
            >
              {i === 0 ? 12 : i}
            </div>
          </div>
        );
      })}

      {/* 11 indentations between each hour number */}
      {[...Array(144)].map((_, i) => {
        // 12 hours * 12 divisions = 144 total positions
        // Skip positions where hour markers are (every 12th position)
        if (i % 12 === 0) return null;

        const angle = (i * 2.5) - 90; // 360 degrees / 144 positions = 2.5 degrees each
        const radius = 280;
        const markerLength = 12;

        return (
          <div
            key={`marker-${i}`}
            className="absolute"
            style={{
              left: '50%',
              top: '50%',
              transform: `translate(-50%, -50%) rotate(${angle + 90}deg)`,
            }}
          >
            <div
              className="w-0.5 bg-white/50 mx-auto"
              style={{
                position: 'absolute',
                top: -radius,
                left: '50%',
                height: `${markerLength}px`,
                transform: 'translateX(-50%)',
              }}
            />
          </div>
        );
      })}

      {/* Center dot */}
      <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 z-20" />

      {/* Hour hand - starts from edge and reaches to center, thinner */}
      <div
        className="absolute top-1/2 left-1/2 w-0 h-0 z-10"
        style={{
          transform: `translate(-50%, -50%) rotate(${hourAngle}deg)`,
        }}
      >
        <div
          className="absolute left-1/2 bg-gradient-to-b from-white to-white/70 shadow-2xl transition-transform duration-1000 ease-linear"
          style={{
            width: '3px',
            height: '280px',
            top: '-280px',
            transformOrigin: 'bottom center',
            transform: 'translateX(-50%)',
            borderRadius: '1.5px',
          }}
        />
      </div>
    </div>
  );
}
