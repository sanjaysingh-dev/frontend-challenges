import React from "react";

const Next = ({ milestone, setMileStone }) => {
  return (
    <button
      className="border w-fit h-fit p-2"
      disabled={milestone === 5}
      onClick={() => {
        setMileStone((prev) => prev + 1);
      }}
    >
      {milestone < 4 ? "Next" : "Finish"}
    </button>
  );
};

export default Next;
