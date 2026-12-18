import { useState } from "react";
import Options from "./components/Options";
import InputMsg from "./components/InputMsg";
import SliderBar from "./components/SliderBar";
import ShowToast from "./components/ShowToast";

const App = () => {
  const [yCord, setYCord] = useState("top");
  const [xCord, setXCord] = useState("left");
  const [type, setType] = useState("success");

  const [message, setMessage] = useState("This is a toast message");
  const [duration, setDuration] = useState(1000);

  return (
    <div className="flex flex-col items-center justify-evenly">
      <Options
        xCord={xCord}
        setXCord={setXCord}
        yCord={yCord}
        setYCord={setYCord}
        type={type}
        setType={setType}
      />
      <InputMsg message={message} setMessage={setMessage} />
      <SliderBar duration={duration} setDuration={setDuration} />
      <ShowToast
        xCord={xCord}
        yCord={yCord}
        type={type}
        message={message}
        duration={duration}
      />
    </div>
  );
};

export default App;
