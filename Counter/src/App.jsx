import React, { useState } from "react";
import DisplayValue from "./components/DisplayValue";
import Decrement from "./components/Decrement";
import Increment from "./components/Increment";
import ChangeValue from "./components/ChangeValue";
import Reset from "./components/Reset";

const App = () => {
  const [value, setValue] = useState(0);
  const [changeValue, setChangeValue] = useState(1);

  return (
    <div className="mx-auto w-100 h-100 bg-amber-100 flex flex-col items-center gap-5 m-10 p-10">
      <DisplayValue value={value} />
      <div className="flex gap-5">
        <Decrement
          value={value}
          changeValue={changeValue}
          setValue={setValue}
        />
        <Increment
          value={value}
          changeValue={changeValue}
          setValue={setValue}
        />
      </div>
      <ChangeValue changeValue={changeValue} setChangeValue={setChangeValue} />
      <Reset setValue={setValue} setChangeValue={setChangeValue} />
    </div>
  );
};

export default App;
