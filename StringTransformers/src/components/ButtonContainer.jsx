import React from "react";

const ButtonContainer = ({ sentence, setNewSentence }) => {
  const buttons = [
    "Lower Case",
    "Upper Case",
    "Camel Case",
    "Pascal Case",
    "Snake Case",
    "Kebab Case",
    "Trim",
  ];

  const Change = (button) => {
    if (button === "Lower Case") setNewSentence(sentence.toLowerCase());
    else if (button === "Upper Case") setNewSentence(sentence.toUpperCase());
    else if (button === "Camel Case") {
      let words = sentence.toLowerCase().split(" ");

      words = words
        .map((word, index) => {
          if (index === 0) return word;
          else return word[0].toUpperCase() + word.slice(1);
        })
        .join("");

      setNewSentence(words);
    } else if (button === "Pascal Case") {
      let words = sentence.toLowerCase().split(" ");

      words = words
        .map((word) => {
          return word[0].toUpperCase() + word.slice(1);
        })
        .join("");

      setNewSentence(words);
    } else if (button === "Snake Case") {
      setNewSentence(sentence.toLowerCase().split(" ").join("_"));
    } else if (button === "Kebab Case") {
      setNewSentence(sentence.toLowerCase().split(" ").join("-"));
    } else if (button === "Trim") setNewSentence(sentence.trim());
  };

  return (
    <div className="flex flex-wrap w-100 h-50 gap-5">
      {buttons.map((button, index) => {
        return (
          <button
            key={index}
            className="w-30 h-10 border bg-gray-200"
            onClick={() => Change(button)}
          >
            {button}
          </button>
        );
      })}
    </div>
  );
};

export default ButtonContainer;
