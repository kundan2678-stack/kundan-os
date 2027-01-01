import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useClock } from '../../hooks/useClock';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export const CalendarWidget: React.FC = () => {
  const today = useClock(60000);
  const [viewOffset, setViewOffset] = useState(0);

  const viewDate = useMemo(() => {
    const d = new Date(today.getFullYear(), today.getMonth() + viewOffset, 1);
    return d;
  }, [today, viewOffset]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthLabel = viewDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const firstDayWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: Array<{ day: number | null; isToday: boolean }> = [];
  for (let i = 0; i < firstDayWeekday; i++) {
    cells.push({ day: null, isToday: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday =
      d === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear();
    cells.push({ day: d, isToday });
  }

  return (
    <div className="glass-widget rounded-[20px] p-3.5 transition-transform duration-200 hover:-translate-y-0.5">
      <div className="flex items-center justify-between mb-2.5">
        <button
          type="button"
          onClick={() => setViewOffset(0)}
          title="Jump to current month"
          className="text-[12.5px] font-semibold text-white/95 hover:text-white tracking-tight"
        >
          {monthLabel}
        </button>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setViewOffset((o) => o - 1)}
            aria-label="Previous month"
            className="p-1 rounded-md text-white/55 hover:text-white hover:bg-white/10 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewOffset((o) => o + 1)}
            aria-label="Next month"
            className="p-1 rounded-md text-white/55 hover:text-white hover:bg-white/10 transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-y-1 text-center">
        {WEEKDAYS.map((wd) => (
          <div
            key={wd}
            className="text-[9.5px] font-medium text-white/45 pb-0.5"
          >
            {wd}
          </div>
        ))}
        {cells.map((cell, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center h-[21px]"
          >
            {cell.day !== null && (
              <span
                className={`w-[20px] h-[20px] rounded-full flex items-center justify-center text-[10.5px] font-medium tabular-nums ${
                  cell.isToday
                    ? 'bg-[#FF453A] text-white font-bold shadow-[0_0_10px_rgba(255,69,58,0.5)]'
                    : 'text-white/85'
                }`}
              >
                {cell.day}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
