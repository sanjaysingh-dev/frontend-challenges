import Submit from "./Submit";
import Cancel from "./Cancel";

const MidSection = ({
  task,
  handleSubmit,
  handleUpdate,
  editIndex,
  handleCancel,
}) => {
  return (
    <>
      <div className="flex gap-2 justify-center">
        <Submit
          task={task}
          handleSubmit={handleSubmit}
          handleUpdate={handleUpdate}
          editIndex={editIndex}
        />
        <Cancel task={task} handleCancel={handleCancel} />
      </div>
      <div className="text-center text-xs p-3">
        Double click on todo to toggle completion status
      </div>
    </>
  );
};

export default MidSection;
