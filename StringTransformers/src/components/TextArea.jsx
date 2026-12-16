import React from "react";

const TextArea = ({ setSentence }) => {
  return (
    <textarea
      className="border w-100 h-30"
      placeholder="Enter a sentence. . ."
      onChange={(e) => setSentence(e.target.value)}
    />
  );
};

export default TextArea;
