import { useState } from "react";
import Board from "./componets/Board";

const App = () => {
  const [board, setBoard] = useState([
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
  ]);

  const [xWins, setXWins] = useState(0);
  const [oWins, setOWins] = useState(0);
  const [draws, setDraws] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);

  const checkWinner = (board) => {
    const winningCombination = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let combo of winningCombination) {
      if (
        board[combo[0]] !== null &&
        board[combo[0]] === board[combo[1]] &&
        board[combo[1]] === board[combo[2]]
      ) {
        board[combo[0]] === "X"
          ? setXWins((prev) => prev + 1)
          : setOWins((prev) => prev + 1);

        return board[combo[0]];
      }
    }

    return null;
  };

  const handleClick = (index) => {
    if (board[index] !== null || winner !== null || isDraw === true) {
      return;
    }

    let newBoard = [...board];

    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);

    if (gameWinner) {
      setWinner(gameWinner);
      return;
    }

    if (newBoard.every((cell) => cell !== null)) {
      setDraws((prev) => prev + 1);
      setIsDraw(true);
      return;
    }

    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  };

  const reset = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setIsDraw(false);
    setWinner(null);
  };

  return (
    <Board
      board={board}
      xWins={xWins}
      oWins={oWins}
      draws={draws}
      handleClick={handleClick}
      winner={winner}
      reset={reset}
      isDraw={isDraw}
      currentPlayer={currentPlayer}
    />
  );
};

export default App;
