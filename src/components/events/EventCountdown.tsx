"use client";

import { useEffect, useState } from "react";

interface EventCountdownProps {
  targetDate: string;
}

export function EventCountdown({ targetDate }: EventCountdownProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const target = new Date(targetDate).getTime();

    function update() {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        setPassed(true);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (passed) return null;

  return (
    <div className="mb-8 flex gap-4" aria-label="Countdown to event">
      {[
        { label: "Days", value: timeLeft.days },
        { label: "Hours", value: timeLeft.hours },
        { label: "Minutes", value: timeLeft.minutes },
        { label: "Seconds", value: timeLeft.seconds },
      ].map((unit) => (
        <div
          key={unit.label}
          className="flex flex-col items-center rounded-xl bg-muis-navy px-4 py-3 text-white"
        >
          <span className="text-2xl font-bold tabular-nums">{unit.value}</span>
          <span className="caption text-white/70">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}
