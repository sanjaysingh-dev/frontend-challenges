import React from "react";
import { handleNumber } from "../functions/handleNumber";
import { handleOperator } from "../functions/handleOperator";
import { handleEquals } from "../functions/handleEqual";
import { handleClear } from "../functions/handleClear";
import { handleDelete } from "../functions/handleDelete";
import { handleSquare } from "../functions/handleSquare";
import { handleSquareRoot } from "../functions/handleSquareRoot";
import { handleSign } from "../functions/handleSign";
import { handlePoint } from "../functions/handlePoint";

const Buttons = ({
  value,
  setValue,
  firstOperand,
  setFirstOperand,
  operator,
  setOperator,
}) => {
  return (
    <div className="grid grid-cols-4 gap-x-3 gap-y-2 w-fit p-5 text-white font-bold">
      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#EB6440] flex justify-center items-center"
        onClick={() => handleClear(setValue, setFirstOperand, setOperator)}
      >
        Clear
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#EB6440] flex justify-center items-center"
        onClick={() => handleDelete(setValue)}
      >
        Del
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#EB6440] flex justify-center items-center"
        onClick={() => handleSign(value, setValue)}
      >
        +-
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#EB6440] flex justify-center items-center"
        onClick={() => handleSquare(value, setValue)}
      >
        x²
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#497174] flex justify-center items-center"
        onClick={() => handleNumber(setValue, "1")}
      >
        1
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#497174] flex justify-center items-center"
        onClick={() => handleNumber(setValue, "2")}
      >
        2
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#497174] flex justify-center items-center"
        onClick={() => handleNumber(setValue, "3")}
      >
        3
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#EB6440] flex justify-center items-center"
        onClick={() =>
          handleOperator(value, setValue, setFirstOperand, setOperator, "+")
        }
      >
        +
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#497174] flex justify-center items-center"
        onClick={() => handleNumber(setValue, "4")}
      >
        4
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#497174] flex justify-center items-center"
        onClick={() => handleNumber(setValue, "5")}
      >
        5
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#497174] flex justify-center items-center"
        onClick={() => handleNumber(setValue, "6")}
      >
        6
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#EB6440] flex justify-center items-center"
        onClick={() =>
          handleOperator(value, setValue, setFirstOperand, setOperator, "/")
        }
      >
        /
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#497174] flex justify-center items-center"
        onClick={() => handleNumber(setValue, "7")}
      >
        7
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#497174] flex justify-center items-center"
        onClick={() => handleNumber(setValue, "8")}
      >
        8
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#497174] flex justify-center items-center"
        onClick={() => handleNumber(setValue, "9")}
      >
        9
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#EB6440] flex justify-center items-center"
        onClick={() =>
          handleOperator(value, setValue, setFirstOperand, setOperator, "-")
        }
      >
        -
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#497174] flex justify-center items-center"
        onClick={() => handleNumber(setValue, "0")}
      >
        0
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#EB6440] flex justify-center items-center"
        onClick={() =>
          handleOperator(value, setValue, setFirstOperand, setOperator, "**")
        }
      >
        xʸ
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#EB6440] flex justify-center items-center"
        onClick={() => handleSquareRoot(value, setValue)}
      >
        √
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#EB6440] flex justify-center items-center"
        onClick={() =>
          handleOperator(value, setValue, setFirstOperand, setOperator, "*")
        }
      >
        *
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#EB6440] flex justify-center items-center"
        onClick={() => handlePoint(value, setValue)}
      >
        .
      </div>

      <div
        className="active:scale-105 hover:bg-gray-400 h-15 w-15 rounded-2xl bg-[#EB6440] flex justify-center items-center"
        onClick={() =>
          handleEquals(
            firstOperand,
            value,
            operator,
            setValue,
            setFirstOperand,
            setOperator,
          )
        }
      >
        =
      </div>
    </div>
  );
};

export default Buttons;
