import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import {
  resetTime,
  setFieldFigure,
  setTime,
  toggleTurn,
} from "../../actions/boardActions";
import { Field } from "./Field";

export const Board = () => {
  const board = useSelector((state) => state.board);
  const timeLeft = useSelector((state) => state.board.timeLeft);
  const dispatch = useDispatch();

  useEffect(() => {
    if (board.isFinished) return;
    const interval = setInterval(() => {
      if (timeLeft > 0) dispatch(setTime(timeLeft ? timeLeft - 1 : 0));
      else {
        dispatch(toggleTurn());
        dispatch(resetTime());
      }
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [board]);

  return (
    <div className="grid grid-cols-3 gap-y-2 w-100 ">
      {board.fields.map((row, ri) =>
        row.map((f, i) => (
          <Field
            key={i}
            figure={f}
            clickHandler={() => {
              if (f !== -1 || board.isFinished) return;
              dispatch(setFieldFigure({ row: ri, column: i }));
              dispatch(resetTime());
            }}
          />
        ))
      )}
    </div>
  );
};
