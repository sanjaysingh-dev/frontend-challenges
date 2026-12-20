const Cancel = ({ task, handleCancel }) => {
  return (
    <button
      className={`border p-2 rounded-2xl text-white bg-blue-600 ${!task.trim() ? "bg-gray-600 cursor-not-allowed" : "bg-blue-600 cursor-pointer"} `}
      disabled={!task.trim()}
      onClick={handleCancel}
    >
      Cancel
    </button>
  );
};

export default Cancel;
