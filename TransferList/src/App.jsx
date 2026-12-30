import { useState } from "react";
import Buttons from "./components/Buttons";

const App = () => {
  const arr = ["USA", "UAE", "India", "Australia", "Canada"];

  const [leftArr, setLeftArr] = useState(arr);
  const [rightArr, setRightArr] = useState([]);
  const [leftSelected, setLeftSelected] = useState([]);
  const [rightSelected, setRightSelected] = useState([]);

  const handleSelection = (country, selected, setSelected) => {
    if (selected) setSelected((prev) => [...prev, country]);
    else setSelected((prev) => prev.filter((c) => c !== country));
  };

  return (
    <div className="flex m-20 justify-center items-center gap-5">
      <div className="flex flex-col h-[250px] w-[200px] p-5 border">
        {leftArr.map((country) => {
          return (
            <div key={country} className="space-x-2">
              <input
                type="checkbox"
                checked={leftSelected.includes(country)}
                onChange={(e) =>
                  handleSelection(country, e.target.checked, setLeftSelected)
                }
              />
              <label>{country}</label>
            </div>
          );
        })}
      </div>
      <Buttons
        leftArr={leftArr}
        rightArr={rightArr}
        setLeftArr={setLeftArr}
        setRightArr={setRightArr}
        leftSelected={leftSelected}
        rightSelected={rightSelected}
        setLeftSelected={setLeftSelected}
        setRightSelected={setRightSelected}
      />
      <div className="flex flex-col h-[250px] w-[200px] p-5 border">
        {rightArr.map((country) => {
          return (
            <div key={country} className="space-x-2">
              <input
                type="checkbox"
                checked={rightSelected.includes(country)}
                onChange={(e) =>
                  handleSelection(country, e.target.checked, setRightSelected)
                }
              />
              <label>{country}</label>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
