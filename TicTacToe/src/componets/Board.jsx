import React from "react";

const Board = ({
  board,
  xWins,
  oWins,
  draws,
  handleClick,
  winner,
  reset,
  isDraw,
  currentPlayer,
}) => {
  return (
    <div className="w-fit mx-auto m-10 flex flex-col">
      <h1 className="text-4xl text-center p-5 font-bold">Tic Tac Toe</h1>
      <div className=" text-center font-bold text-xl p-3">
        {winner
          ? `Status: Player ${winner} is the winner`
          : isDraw
            ? `Status: Draw`
            : `Status: Playing - ${currentPlayer}'s Turn`}
      </div>

      <div className="flex gap-10 font-bold text-2xl justify-center m-2">
        <div className="text-center">
          <div>X</div> <div>{xWins} Wins</div>
        </div>
        <div className="text-center">
          <div>O</div> <div>{oWins} Wins</div>
        </div>
        <div className="text-center">
          <div>=</div> <div>{draws} Draws</div>
        </div>
      </div>

      <div className="grid grid-cols-3">
        {board.map((cell, index) => {
          return (
            <div
              key={index}
              className="w-30 h-30 border flex items-center justify-center text-3xl hover:bg-gray-200 hover:shadow-sm"
              onClick={() => handleClick(index)}
            >
              {cell}
            </div>
          );
        })}
      </div>
      <button className="m-5 p-5 text-2xl border" onClick={() => reset()}>
        Reset
      </button>
    </div>
  );
};

export default Board;
