import { useState, useEffect } from "react";

const App = () => {
  const [light, setLight] = useState("green");
  const [counter, setCounter] = useState(3);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (counter > 1) {
        setCounter(counter - 1);
      } else if (light === "green") {
        setLight("yellow");
        setCounter(2);
      } else if (light === "yellow") {
        setLight("red");
        setCounter(5);
      } else {
        setLight("green");
        setCounter(3);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [light, counter]);

  return (
    <>
      <div className="h-80 w-30 bg-black rounded-3xl flex flex-col justify-evenly items-center mx-auto m-10">
        <div
          className={`h-20 w-20 rounded-full ${light === "red" ? "bg-red-500" : "bg-gray-500"}`}
        ></div>
        <div
          className={`h-20 w-20 rounded-full ${light === "yellow" ? "bg-yellow-500" : "bg-gray-500"}`}
        ></div>
        <div
          className={`h-20 w-20 rounded-full ${light === "green" ? "bg-green-500" : "bg-gray-500"}`}
        ></div>
      </div>
      <div className="text-center text-3xl font-bold">{counter}</div>
    </>
  );
};

export default App;
