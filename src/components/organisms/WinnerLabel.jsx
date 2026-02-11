import { useSelector } from "react-redux";

export const WinnerLabel = () => {
  const board = useSelector((state) => state.board);
  return board.isFinished && <div>Zwycięzca {board.isDraw ? "Remis" : board.winner}</div>;
};
