import { useEffect, useState } from "react";
import InputBox from "./components/InputBox";
import Checks from "./components/Checks";
import Length from "./components/Length";
import Strength from "./components/Strength";
import ProgressBar from "./components/ProgressBar";

const App = () => {
  const [password, setPassword] = useState("");
  const [lCase, setLCase] = useState(false);
  const [uCase, setUCase] = useState(false);
  const [number, setNumber] = useState(false);
  const [symbol, setSymbol] = useState(false);
  const [strength, setStrength] = useState("Weak");

  const pCheck = () => {
    setLCase(false);
    setUCase(false);
    setNumber(false);
    setSymbol(false);

    for (let ch of password) {
      if (ch >= "a" && ch <= "z") setLCase(true);
      if (ch >= "A" && ch <= "Z") setUCase(true);
      if (ch >= "0" && ch <= "9") setNumber(true);
      if (
        !(ch >= "a" && ch <= "z") &&
        !(ch >= "A" && ch <= "Z") &&
        !(ch >= "0" && ch <= "9")
      ) {
        setSymbol(true);
      }
    }
  };

  useEffect(() => {
    pCheck();
  }, [password]);

  useEffect(() => {
    const score = [lCase, uCase, number, symbol].filter(Boolean).length;

    if (password.length < 8 || score <= 2) {
      setStrength("Weak");
    } else if (score === 3) {
      setStrength("Medium");
    } else {
      setStrength("Strong");
    }
  }, [password, lCase, uCase, number, symbol]);

  return (
    <div className="flex flex-col justify-center items-center gap-5">
      <InputBox password={password} setPassword={setPassword} />

      <Checks lCase={lCase} uCase={uCase} number={number} symbol={symbol} />

      <ProgressBar strength={strength} />

      <Length password={password} />

      <Strength strength={strength} />
    </div>
  );
};

export default App;
