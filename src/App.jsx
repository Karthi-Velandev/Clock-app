import React from 'react';
import './App.css';
import ClockAndCalendar from './Clock.jsx';
import Timer from './Timer.jsx';
import Stopwatch from './Stopwatch.jsx';

function App() {
  return (
    <>
    <h1>Hello This is my Clock Website</h1>
    <div className="app-container">
      <ClockAndCalendar />
      <Timer />
      <Stopwatch />
    </div>
    </>
  );
}

export default App;