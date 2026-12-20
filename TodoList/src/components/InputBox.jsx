const InputBox = ({ task, setTask }) => {
  return (
    <div className="w-full text-center m-10">
      <input
        type="text"
        value={task}
        placeholder="Enter your todo"
        className="w-200 p-2 border shadow-2xl rounded-2xl cursor-text"
        onChange={(e) => setTask(e.target.value)}
      />
    </div>
  );
};

export default InputBox;
