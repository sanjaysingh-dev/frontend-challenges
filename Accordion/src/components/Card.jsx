import { useState } from "react";

const Card = ({ obj }) => {
  const [btn, setbtn] = useState(false);

  return (
    <div className="flex flex-col p-5 border border-gray-300">
      <div className="flex justify-between">
        <span className="font-bold">{obj.question}</span>
        <button
          className="border bg-gray-400 w-6 rounded-full"
          onClick={() => setbtn(!btn)}
        >
          {btn ? "-" : "+"}
        </button>
      </div>

      <div className={btn ? "visible" : "hidden"}>
        {<p className="text-sm mt-5">{obj.desc}</p>}
      </div>
    </div>
  );
};

export default Card;
