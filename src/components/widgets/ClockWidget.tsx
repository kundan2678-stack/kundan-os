import React, { useEffect, useRef, useState } from 'react';

export const ClockWidget: React.FC = () => {
  const [now, setNow] = useState<Date>(() => new Date());
  const secondHandRef = useRef<SVGGElement | null>(null);
  const minuteHandRef = useRef<SVGLineElement | null>(null);
  const hourHandRef = useRef<SVGLineElement | null>(null);

  // Update digital readout once per second (1Hz)
  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Sweep analog hands at 60fps via SVG DOM transforms without React re-renders
  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      const d = new Date();
      const ms = d.getMilliseconds();
      const seconds = d.getSeconds() + ms / 1000;
      const minutes = d.getMinutes() + seconds / 60;
      const hours = (d.getHours() % 12) + minutes / 60;

      secondHandRef.current?.setAttribute(
        'transform',
        `rotate(${seconds * 6} 60 60)`
      );
      minuteHandRef.current?.setAttribute(
        'transform',
        `rotate(${minutes * 6} 60 60)`
      );
      hourHandRef.current?.setAttribute(
        'transform',
        `rotate(${hours * 30} 60 60)`
      );

      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const seconds = now.getSeconds();
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  const digitalTime = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  const digitalDate = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="glass-widget rounded-[20px] p-3.5 flex flex-col items-center justify-between transition-transform duration-200 hover:-translate-y-0.5">
      {/* Analog Dial */}
      <svg
        viewBox="0 0 120 120"
        className="w-[104px] h-[104px]"
        aria-label="Analog clock"
      >
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="rgba(0,0,0,0.28)"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.2"
        />

        {/* Tick marks */}
        {Array.from({ length: 60 }).map((_, i) => {
          const isHour = i % 5 === 0;
          return (
            <line
              key={i}
              x1="60"
              y1={isHour ? '7' : '8.5'}
              x2="60"
              y2={isHour ? '11.5' : '10.5'}
              stroke={
                isHour ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.22)'
              }
              strokeWidth={isHour ? '1.3' : '0.8'}
              strokeLinecap="round"
              transform={`rotate(${i * 6} 60 60)`}
            />
          );
        })}

        {/* Hour Numbers */}
        {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
          const angle = ((idx * 30 - 90) * Math.PI) / 180;
          const x = 60 + Math.cos(angle) * 39;
          const y = 60 + Math.sin(angle) * 39 + 3;
          return (
            <text
              key={num}
              x={x}
              y={y}
              textAnchor="middle"
              fill="rgba(255,255,255,0.86)"
              fontSize="8.5"
              fontWeight="600"
            >
              {num}
            </text>
          );
        })}

        {/* Hour Hand */}
        <line
          ref={hourHandRef}
          x1="60"
          y1="64"
          x2="60"
          y2="35"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          transform={`rotate(${hours * 30} 60 60)`}
        />

        {/* Minute Hand */}
        <line
          ref={minuteHandRef}
          x1="60"
          y1="65"
          x2="60"
          y2="23"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          transform={`rotate(${minutes * 6} 60 60)`}
        />

        {/* Sweeping Red Second Hand */}
        <g ref={secondHandRef} transform={`rotate(${seconds * 6} 60 60)`}>
          <line
            x1="60"
            y1="71"
            x2="60"
            y2="18"
            stroke="#FF453A"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="60" cy="60" r="2.8" fill="#FF453A" />
        </g>

        <circle cx="60" cy="60" r="1.2" fill="#FFFFFF" />
      </svg>

      {/* Digital Readout */}
      <div className="text-center mt-1.5">
        <div className="text-[14px] font-bold tracking-tight text-white tabular-nums">
          {digitalTime}
        </div>
        <div className="text-[10.5px] text-white/55 font-medium">
          {digitalDate}
        </div>
      </div>
    </div>
  );
};
