const GridContainer = ({
  size,
  delay,
  cell,
  setCell,
  clickedCells,
  setClickedCells,
  deselecting,
  setDeselecting,
}) => {
  return (
    <div
      className="grid gap-5"
      style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
    >
      {cell.map((value, index) => (
        <div
          key={index}
          className={`aspect-square w-full ${
            value ? "bg-green-500" : "bg-white"
          } border`}
          onClick={() => {
            if (deselecting || cell[index]) return;

            const newCell = [...cell];
            newCell[index] = true;
            setCell(newCell);

            const newClickedCells = [...clickedCells, index];

            setClickedCells(newClickedCells);

            if (newClickedCells.length === cell.length) {
              setDeselecting(true);

              const reversedCells = [...newClickedCells].reverse();

              reversedCells.forEach((cellIndex, i) => {
                setTimeout(
                  () => {
                    setCell((prevCells) => {
                      const newCells = [...prevCells];
                      newCells[cellIndex] = false;
                      return newCells;
                    });

                    if (i === reversedCells.length - 1) {
                      setDeselecting(false);
                    }
                  },
                  (i + 1) * delay,
                );
              });
              setClickedCells([]);
            }
          }}
        ></div>
      ))}
    </div>
  );
};

export default GridContainer;
