import { useSelector } from "react-redux";
export const TimeLabel = () => {
  const board = useSelector((state) => state.board);
  return !board.isFinished && <div>Pozostało: {board.timeLeft} s </div>;
};
