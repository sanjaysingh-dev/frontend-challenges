import React, { useState } from "react";
import Input from "./components/Input";
import Reset from "./components/Reset";
import Check from "./components/Check";
import Message from "./components/Message";

const App = () => {
  const [value, setValue] = useState(Math.floor(Math.random() * 101));
  const [msg, setMsg] = useState("");
  const [guess, setGuess] = useState(null);

  return (
    <div className="flex flex-col items-center gap-5  w-screen h-screen justify-center">
      <Input guess={guess} setGuess={setGuess} />
      <div className="flex gap-10">
        <Reset setValue={setValue} setGuess={setGuess} setMsg={setMsg} />
        <Check value={value} guess={guess} setMsg={setMsg} />
      </div>
      <Message msg={msg} />
    </div>
  );
};

export default App;
