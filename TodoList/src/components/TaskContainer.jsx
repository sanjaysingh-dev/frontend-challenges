import { useState } from "react";

const TaskContainer = ({ list, handleEdit, handleDelete }) => {
  const [completed, setCompleted] = useState([]);

  const toggeleCompleted = (index) => {
    const updatedList = [...completed];
    updatedList[index] = !updatedList[index];

    setCompleted(updatedList);
  };

  const handleTaskDelete = (index) => {
    setCompleted((prev) => prev.filter((task, i) => i !== index));
    handleDelete(index);
  };

  return (
    <div className="w-full max-w-md h-fit mx-auto flex flex-col justify-center items-center">
      {list.map((task, index) => {
        return (
          <div
            key={index}
            className="w-full flex justify-between items-center p-2"
          >
            <div
              onDoubleClick={() => toggeleCompleted(index)}
              className={
                completed[index] && "line-through italic text-gray-400"
              }
            >
              {task}
            </div>
            <div className="space-x-1">
              <button
                className="text-xs text-white p-2 bg-green-400 rounded-2xl"
                onClick={() => handleEdit(index)}
              >
                Edit
              </button>
              <button
                className="text-xs text-white p-2 bg-red-400 rounded-2xl"
                onClick={() => handleTaskDelete(index)}
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskContainer;
