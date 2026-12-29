import { useState, useEffect } from "react";
import Buttons from "./components/Buttons";

const App = () => {
  const [timer, setTimer] = useState(0);
  const [timerId, setTimerId] = useState(null);

  const isRunning = timerId !== null;

  const start = () => {
    if (timerId !== null) return;

    const id = setInterval(() => {
      setTimer((prev) => prev + 10);
    }, 10);

    setTimerId(id);
  };

  const pause = () => {
    clearInterval(timerId);
    setTimerId(null);
  };

  const reset = () => {
    clearInterval(timerId);
    setTimerId(null);
    setTimer(0);
  };

  const formatTime = () => {
    const minutes = Math.floor(timer / 60000);
    const seconds = Math.floor((timer % 60000) / 1000);
    const milli = Math.floor((timer % 1000) / 10);

    const min = minutes < 10 ? `0${minutes}` : minutes;
    const sec = seconds < 10 ? `0${seconds}` : seconds;
    const ms = milli < 10 ? `0${milli}` : milli;

    return `${min}:${sec}:${ms}`;
  };

  useEffect(() => {
    return () => clearInterval(timerId);
  }, [timerId]);

  return (
    <div className="bg-gray-300 rounded-full h-[250px] w-[250px] mx-auto m-15 flex flex-col justify-center items-center gap-2 shadow-xl">
      <div className="text-3xl font-bold text-purple-800">Stopwatch</div>
      <div className="text-red-800 text-3xl font-bold">{formatTime()}</div>
      <Buttons
        start={start}
        pause={pause}
        reset={reset}
        isRunning={isRunning}
      />
    </div>
  );
};

export default App;
