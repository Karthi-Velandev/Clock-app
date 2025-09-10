import React, { useState, useEffect } from 'react';

function ClockAndCalendar() {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const dateOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };

  return (
    <div className="widget">
      <div className="time">{currentDateTime.toLocaleTimeString()}</div>
      <div className="date">{currentDateTime.toLocaleDateString(undefined, dateOptions)}</div>
    </div>
  );
}

export default ClockAndCalendar;