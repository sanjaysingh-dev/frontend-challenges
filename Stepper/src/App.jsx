import React, { useState, useEffect } from "react";
import Msg from "./components/Msg";
import Previous from "./components/Previous";
import Next from "./components/Next";
import Steps from "./components/Steps";

const App = () => {
  const [milestone, setMileStone] = useState(1);

  const messages = {
    1: "Add contact details for further communications.",
    2: "Add shipping address for successful delivery.",
    3: "Complete Payment to complete the order.",
    4: "Ready to get delivered!",
    5: "Order Delivered successfully! 🎉",
  };

  const [message, setMessage] = useState(messages[1]);

  useEffect(() => {
    setMessage(messages[milestone]);
  }, [milestone]);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex justify-evenly m-10 w-screen">
        {[1, 2, 3, 4].map((step) => (
          <Steps
            key={step}
            step={step}
            milestone={milestone}
            setMileStone={setMileStone}
          />
        ))}
      </div>

      <Msg message={message} />

      <div className="flex gap-10">
        <Previous milestone={milestone} setMileStone={setMileStone} />

        <Next milestone={milestone} setMileStone={setMileStone} />
      </div>
    </div>
  );
};

export default App;
