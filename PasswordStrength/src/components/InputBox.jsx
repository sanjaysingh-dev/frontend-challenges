const InputBox = ({ password, setPassword }) => {
  return (
    <div className="text-center mt-15">
      <input
        value={password}
        placeholder="Enter the password"
        className="w-150 border p-3 outline-blue-400"
        onChange={(e) => setPassword(e.target.value)}
      />
    </div>
  );
};

export default InputBox;
