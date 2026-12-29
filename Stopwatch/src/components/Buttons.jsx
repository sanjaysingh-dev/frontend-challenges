const Buttons = ({ start, pause, reset, isRunning }) => {
  return (
    <div className="space-x-3">
      <button
        className="text-white h-fit w-fit bg-violet-400 rounded-2xl p-2"
        onClick={start}
        disabled={isRunning}
      >
        Start
      </button>
      <button
        className="text-white h-fit w-fit bg-violet-400 rounded-2xl p-2"
        onClick={pause}
        disabled={!isRunning}
      >
        Pause
      </button>
      <button
        className="text-white h-fit w-fit bg-violet-400 rounded-2xl p-2"
        onClick={reset}
      >
        Reset
      </button>
    </div>
  );
};

export default Buttons;
