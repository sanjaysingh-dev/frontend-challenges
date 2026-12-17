import React from "react";

const Previous = ({ milestone, setMileStone }) => {
  return (
    <button
      className="border w-fit h-fit p-2"
      disabled={milestone === 1}
      onClick={() => setMileStone((prev) => prev - 1)}
    >
      Previous
    </button>
  );
};

export default Previous;
