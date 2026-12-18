const InputMsg = ({ message, setMessage }) => {
  return (
    <div className="text-center">
      <input
        className="text-xl w-150 border p-1 outline-blue-300"
        onChange={(e) => setMessage(e.target.value)}
        value={message}
      />
    </div>
  );
};

export default InputMsg;
