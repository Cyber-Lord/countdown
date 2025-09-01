import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

function App() {
  const [timeLeft, setTimeLeft] = useState({});

  // Set target date (e.g., New Year)
  const targetDate = new Date("2026-01-01T00:00:00");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      let timeLeft = {};

      if (difference > 0) {
        timeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      } else {
        clearInterval(interval);
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
        // clearInterval(interval);
      }

      setTimeLeft(timeLeft);
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const timerComponents = Object.keys(timeLeft).map((interval) => {
    return (
      <div key={interval} className="flex flex-col items-center mx-4">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-4xl sm:text-5xl md:text-6xl rounded-lg shadow-lg w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
          {String(timeLeft[interval]).padStart(2, '0')}
        </div>
        <span className="text-gray-700 font-medium mt-2 capitalize text-lg">
          {interval}
        </span>
      </div>
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 text-center mb-8">
        Launching in.....🎉
      </h1>
      <div className="flex flex-wrap justify-center gap-6 mb-8">
        {timerComponents}
      </div>
      <p className="text-gray-500 text-sm sm:text-base text-center max-w-md">
        The clock is ticking. Naija Business Community is coming....!
      </p>
    </div>
  );
}

export default App;