const Options = ({ xCord, setXCord, yCord, setYCord, type, setType }) => {
  return (
    <div className="flex flex-col gap-5 justify-center items-center m-5">
      <select
        className="text-xl w-150 border p-1 active:border-blue-300"
        value={xCord}
        onChange={(e) => setXCord(e.target.value)}
      >
        <option value="left">Left</option>
        <option value="right">Right</option>
      </select>
      <select
        className="text-xl w-150 border p-1 active:border-blue-300"
        value={yCord}
        onChange={(e) => setYCord(e.target.value)}
      >
        <option value="top">Top</option>
        <option value="bottom">Bottom</option>
      </select>
      <select
        className="text-xl w-150 border p-1"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="success">Success</option>
        <option value="default">Normal</option>
        <option value="error">Error</option>
        <option value="warning">Warning</option>
        <option value="info">Info</option>
      </select>
    </div>
  );
};

export default Options;
