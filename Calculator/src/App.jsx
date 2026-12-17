import React, { useState } from "react";
import OutputBox from "./components/OutputBox";
import Buttons from "./components/Buttons";

const App = () => {
  const [value, setValue] = useState("");
  const [firstOperand, setFirstOperand] = useState("");
  const [operator, setOperator] = useState("");
  return (
    <div className="w-[300px] h-[550px] bg-gray-300 rounded-xl mx-auto mt-20 flex flex-col items-center">
      <OutputBox value={value} />
      <Buttons
        value={value}
        setValue={setValue}
        firstOperand={firstOperand}
        setFirstOperand={setFirstOperand}
        operator={operator}
        setOperator={setOperator}
      />
    </div>
  );
};

export default App;
