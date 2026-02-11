import { boardSlice } from "../reducers/boardReducer";
const actions = boardSlice.actions;

export const setFieldFigure = (cords) => {
  return (dispatch, getState) => {
    dispatch(actions.setFieldFigure(cords));
    checkIsWinner(getState(), () => {
      dispatch(actions.setWinner());
      dispatch(actions.finish());
    });
    checkIsDraw(getState(), () => {
      dispatch(actions.finish());
      dispatch(actions.setDraw());
    });
    dispatch(actions.toogleTurn());
  };
};

export const toggleTurn = () => {
  return (dispatch) => dispatch(actions.toogleTurn());
};

export const setTime = (t) => {
  return (dispatch) => {
    dispatch(actions.setTimeLeft(t));
  };
};
const checkIsWinner = (state, onfinished) => {
  const fields = state.board.fields;
  //wiersze
  fields.forEach((row) => {
    if (row[0] != -1 && row[0] == row[1] && row[0] == row[2]) {
      onfinished();
      return true;
    }
  });
  //kolumny
  for (let i = 0; i < 3; i++) {
    if (
      fields[0][i] !== -1 &&
      fields[0][i] === fields[1][i] &&
      fields[0][i] === fields[2][i]
    ) {
      onfinished();
      return true;
    }
  }
  //diagonala
  if (
    fields[1][1] !== -1 &&
    fields[0][0] === fields[1][1] &&
    fields[0][0] === fields[2][2]
  ) {
    onfinished();
    return true;
  }
  // przeciwdiagonala
  if (
    fields[1][1] !== -1 &&
    fields[2][0] === fields[1][1] &&
    fields[2][0] === fields[0][2]
  ) {
    onfinished();
    return true;
  }
  return false;
};

const checkIsDraw = (state, ondraw) => {
  const fields = state.board.fields;
  for (let row of fields) for (let f of row) if (f === -1) return false;
  ondraw();
  return true;
};
export const resetGame = () => {
  return (dispatch) => dispatch(actions.reset());
};

export const resetTime = () => {
  return (dispatch) => dispatch(actions.resetTime());
};
