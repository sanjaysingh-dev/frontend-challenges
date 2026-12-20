import InputBox from "./components/InputBox";
import MidSection from "./components/MidSection";
import TaskContainer from "./components/TaskContainer";
import { useState, useEffect } from "react";

const App = () => {
  const [task, setTask] = useState("");
  const [list, setList] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || [];
  });
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(list));
  }, [list]);

  const handleSubmit = () => {
    if (!task.trim()) return;

    setList([...list, task]);
    setTask("");
  };

  const handleCancel = () => {
    setTask("");
    setEditIndex(null);
  };

  const handleEdit = (index) => {
    setTask(list[index]);
    setEditIndex(index);
  };

  const handleUpdate = () => {
    if (!task.trim()) return;

    setList((prev) =>
      prev.map((item, index) => (index === editIndex ? task : item)),
    );

    setTask("");
    setEditIndex(null);
  };

  const handleDelete = (index) => {
    setList((prev) => prev.filter((task, i) => i !== index));
  };

  return (
    <div>
      <InputBox task={task} setTask={setTask} />
      <MidSection
        task={task}
        handleSubmit={handleSubmit}
        handleUpdate={handleUpdate}
        editIndex={editIndex}
        handleCancel={handleCancel}
      />
      <TaskContainer
        list={list}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default App;
