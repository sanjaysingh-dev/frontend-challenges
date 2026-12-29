import { useState } from "react";

const App = () => {
  const board = [];
  const [selectedSq, setSelectedSq] = useState(null);

  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const isBlack = (i + j) % 2 === 0;

      const isSelected = selectedSq?.i === i && selectedSq?.j === j;
      const isDiagonal =
        selectedSq !== null &&
        !isSelected &&
        Math.abs(selectedSq.i - i) === Math.abs(selectedSq.j - j);

      let color = "";

      if (isSelected) color = "bg-red-800";
      else if (isDiagonal) color = "bg-red-600";
      else color = isBlack ? "bg-black" : "bg-white";

      board.push(
        <div
          key={`${i}-${j}`}
          className={`h-20 w-20 ${color} cursor-pointer transition-colors`}
          onClick={() => setSelectedSq({ i, j })}
        ></div>,
      );
    }
  }

  return (
    <div className="grid grid-cols-8 w-fit border-2 mx-auto m-20 ">{board}</div>
  );
};

export default App;
