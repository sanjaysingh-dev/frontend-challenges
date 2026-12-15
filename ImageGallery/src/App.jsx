import React, { useState } from "react";
import ImageContainer from "./components/ImageContainer";

const App = () => {
  const [imageUrl, setImageUrl] = useState("");

  return (
    <>
      <div className="text-center m-10 p-5"> Click on an Image!</div>
      <ImageContainer setImageUrl={setImageUrl} />
      <img
        className={
          imageUrl
            ? "m-10 mx-auto h-60 w-60 rounded-2xl shadow-2xl object-cover"
            : "invisible"
        }
        src={imageUrl}
      />
    </>
  );
};

export default App;
