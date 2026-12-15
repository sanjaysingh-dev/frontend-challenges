import React, { useState } from "react";

const App = () => {
  const [number, setNumber] = useState("");

  const handleNumber = (e) => {
    let value = e.target.value;

    value = value.replace(/\D/g, "").slice(0, 16);

    value.length > 3
      ? setNumber(`+(${value.slice(0, 3)}) - ${value.slice(3)}`)
      : setNumber(value);
  };

  return (
    <div className="flex flex-col m-10 items-center gap-5">
      <input
        value={number}
        type="text"
        placeholder="Mobile Number"
        className="border h-12 w-100 p-2"
        onChange={handleNumber}
      />
      <span>+(123) - 4567890</span>
    </div>
  );
};

export default App;
