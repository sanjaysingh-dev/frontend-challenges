import React from "react";

const Input = ({ guess, setGuess }) => {
  return (
    <div className="flex flex-col items-center gap-5">
      <span>Guess a number between 0 and 100</span>
      <input
        type="number"
        defaultValue={guess}
        className="bg-gray-300 border"
        onChange={(e) =>
          setGuess(e.target.value === "" ? null : Number(e.target.value))
        }
      />
    </div>
  );
};

export default Input;
