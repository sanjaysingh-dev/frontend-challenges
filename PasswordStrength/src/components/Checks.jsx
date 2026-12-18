const Checks = ({ lCase, uCase, number, symbol }) => {
  return (
    <div className="flex justify-evenly w-150 mx-auto text-sm">
      <span className={lCase && "text-green-400"}>Lowercase</span>
      <span className={uCase && "text-green-400"}>Uppercase</span>
      <span className={number && "text-green-400"}>Number</span>
      <span className={symbol && "text-green-400"}>Symbol</span>
    </div>
  );
};

export default Checks;
