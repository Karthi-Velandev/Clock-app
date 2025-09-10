import React, { useState, useEffect } from 'react';

function Timer() {
  const [inputMinutes, setInputMinutes] = useState(1);
  const [seconds, setSeconds] = useState(inputMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (isRunning && seconds > 0) {
      const timer = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (seconds === 0) {
      setIsRunning(false);
    }
  }, [isRunning, seconds]);

  const handleStartStop = () => {
    if (seconds > 0) {
      setIsRunning(!isRunning);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(inputMinutes * 60);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    const newMinutes = value === '' ? 0 : parseInt(value, 10);
    
    if (!isNaN(newMinutes) && newMinutes >= 0) {
      setInputMinutes(newMinutes);
      setSeconds(newMinutes * 60);
    }
  };

  const formatTime = () => {
    const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
    const remainingSeconds = String(seconds % 60).padStart(2, '0');
    return `${minutes}:${remainingSeconds}`;
  };

  return (
    <div className="widget">
      <h2>Countdown Timer</h2>
      
      <div className="timer-input">
        <input 
          type="number" 
          value={inputMinutes}
          onChange={handleInputChange} 
          disabled={isRunning}
          min="0"
        />
        <label>Minutes</label>
      </div>

      <div className="display">{formatTime()}</div>
      
      <div className="controls">
        <button onClick={handleStartStop}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

export default Timer;