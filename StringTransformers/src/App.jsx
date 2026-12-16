import React, { use, useState } from "react";
import TextArea from "./components/TextArea";
import ButtonContainer from "./components/ButtonContainer";
import TransformedSentence from "./components/TransformedSentence";

const App = () => {
  const [sentence, setSentence] = useState("");
  const [newSentence, setNewSentence] = useState(sentence);

  return (
    <div className="flex flex-col items-center m-10 gap-5">
      <TextArea setSentence={setSentence} />
      <ButtonContainer sentence={sentence} setNewSentence={setNewSentence} />
      <TransformedSentence newSentence={newSentence} />
    </div>
  );
};

export default App;
