import React from "react";

const OutputBox = ({ value }) => {
  return (
    <div className="bg-gray-800 rounded-sm h-15 w-65 m-5 p-5 text-white text-end">
      {value}
    </div>
  );
};

export default OutputBox;
