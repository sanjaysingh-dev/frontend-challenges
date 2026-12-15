import React, { useState } from "react";

const ChangeValue = ({ changeValue, setChangeValue }) => {
  return (
    <div className="flex gap-5">
      <span>Increment/Decrement By:</span>
      <input
        type="number"
        onChange={(e) => setChangeValue(Number(e.target.value))}
        className="w-20 bg-white border"
        value={changeValue}
      />
    </div>
  );
};

export default ChangeValue;
