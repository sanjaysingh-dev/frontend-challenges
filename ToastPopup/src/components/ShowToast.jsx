import { toast, ToastContainer } from "react-toastify";

const ShowToast = ({ xCord, yCord, type, message, duration }) => {
  const notify = () => toast(message, { type: type, autoClose: duration });

  return (
    <>
      <button
        className="w-30 h-10 bg-blue-500 m-10 rounded-sm text-white hover:bg-blue-600"
        onClick={() => notify()}
      >
        Show Toast
      </button>
      <ToastContainer position={`${yCord}-${xCord}`} hideProgressBar={true} />
    </>
  );
};

export default ShowToast;
