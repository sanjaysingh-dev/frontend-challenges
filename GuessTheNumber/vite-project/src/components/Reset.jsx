import React from "react";

const Reset = ({ setValue, setGuess, setMsg }) => {
  return (
    <button
      className="bg-gray-300 rounded-2xl p-3"
      onClick={() => {
        setValue(Math.floor(Math.random() * 101));
        setGuess(null);
        setMsg("");
      }}
    >
      Reset
    </button>
  );
};

export default Reset;
