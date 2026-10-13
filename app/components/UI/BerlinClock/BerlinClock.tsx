'use client';

import { useEffect, useState } from 'react';

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

// The time is only set after mount so the server render and the first client render
// match (the server's clock is not the visitor's). Until then it shows the city alone.
const BerlinClock = () => {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);

  return <>{time ? `berlin · ${time}` : 'berlin'}</>;
};

export default BerlinClock;
