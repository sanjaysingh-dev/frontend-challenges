const Buttons = ({
  leftArr,
  rightArr,
  setLeftArr,
  setRightArr,
  leftSelected,
  rightSelected,
  setLeftSelected,
  setRightSelected,
}) => {
  const moveRight = () => {
    setRightArr((prev) => [...prev, ...leftSelected].sort());
    setLeftArr((prev) =>
      prev.filter((country) => !leftSelected.includes(country)),
    );
    setLeftSelected([]);
  };

  const moveLeft = () => {
    setLeftArr((prev) => [...prev, ...rightSelected].sort());
    setRightArr((prev) =>
      prev.filter((country) => !rightSelected.includes(country)),
    );
    setRightSelected([]);
  };

  const moveAllLeft = () => {
    setLeftArr((prev) => [...prev, ...rightArr].sort());
    setRightArr([]);
    setRightSelected([]);
  };

  const moveAllRight = () => {
    setRightArr((prev) => [...prev, ...leftArr].sort());
    setLeftArr([]);
    setLeftSelected([]);
  };

  return (
    <div className="flex flex-col gap-3">
      <button
        className="border bg-gray-300 px-3 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={() => moveAllRight()}
        disabled={leftArr.length === 0}
      >
        {`>>`}
      </button>
      <button
        className="border bg-gray-300 px-3 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={() => moveRight()}
        disabled={leftSelected.length === 0}
      >
        {`>`}
      </button>
      <button
        className="border bg-gray-300 px-3 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={() => moveLeft()}
        disabled={rightSelected.length === 0}
      >
        {`<`}
      </button>
      <button
        className="border bg-gray-300 px-3 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={() => moveAllLeft()}
        disabled={rightArr.length === 0}
      >
        {`<<`}
      </button>
    </div>
  );
};

export default Buttons;
