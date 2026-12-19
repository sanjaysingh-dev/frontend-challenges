import { useState, useEffect } from "react";
import GridContainer from "./components/GridContainer";
import Config from "./components/Config";

const App = () => {
  const [size, setSize] = useState(3);
  const [delay, setDelay] = useState(550);
  const [cell, setCell] = useState(Array(9).fill(null));
  const [clickedCells, setClickedCells] = useState([]);
  const [deselecting, setDeselecting] = useState(false);

  useEffect(() => {
    setCell(Array(size * size).fill(null));
    setClickedCells([]);
    setDeselecting(false);
  }, [size]);

  return (
    <div className="w-full max-w-[500px] mx-auto m-20">
      <GridContainer
        size={size}
        delay={delay}
        cell={cell}
        setCell={setCell}
        clickedCells={clickedCells}
        setClickedCells={setClickedCells}
        deselecting={deselecting}
        setDeselecting={setDeselecting}
      />
      <div className="fixed top-4 right-4">
        <Config
          size={size}
          delay={delay}
          setSize={setSize}
          setDelay={setDelay}
        />
      </div>
    </div>
  );
};

export default App;
