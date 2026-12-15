import React from "react";

const Reset = ({ setValue, setChangeValue }) => {
  return (
    <button
      className="text-xl border w-25 h-10 rounded-2xl"
      onClick={() => {
        setValue(0);
        setChangeValue(1);
      }}
    >
      Reset
    </button>
  );
};

export default Reset;
