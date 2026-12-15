import React from "react";

const Check = ({ value, guess, setMsg }) => {
  const checkNumber = () => {
    if (guess === "") setMsg("Enter a number!");
    else if (guess === value) setMsg("Your guess is correct!");
    else if (guess < value) setMsg("Your guess is smaller than the number");
    else setMsg("Your guess is larger than the number");
  };

  return (
    <button
      className="bg-gray-300 rounded-2xl p-3"
      onClick={() => checkNumber()}
    >
      Check
    </button>
  );
};

export default Check;
