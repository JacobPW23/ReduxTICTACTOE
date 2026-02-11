import { useSelector } from "react-redux";

export const TurnLabel = () => {
  const board = useSelector((state) => state.board);
  return (
    !board.isFinished && <div>Ruch: {board.turn ? "Krzyżyk" : "Kółko"}</div>
  );
};
