import React from "react";

const Decrement = ({ value, changeValue, setValue }) => {
  return (
    <button
      className="text-3xl border w-15 h-10 rounded-2xl"
      onClick={() => setValue(value - changeValue)}
    >
      -
    </button>
  );
};

export default Decrement;
