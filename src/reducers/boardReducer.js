import { createSlice } from "@reduxjs/toolkit";

// 1. Define initial state outside to make it reusable
const initialState = {
  fields: [
    [-1, -1, -1],
    [-1, -1, -1],
    [-1, -1, -1],
  ],
  turn: 0,
  winner: null,
  isDraw: false,
  isFinished: false,
  timeLeft: 15,
};

export const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    setFieldFigure(state, action) {
      const { row, column } = action.payload;
      state.fields[row][column] = state.turn;
    },
    toogleTurn(state) {
      state.turn = state.turn === 0 ? 1 : 0;
    },
    finish(state) {
      state.isFinished = true;
    },
    setDraw(state) {
      state.isDraw = true;
    },
    setWinner(state, action) {
      state.winner = state.turn ? "Krzyżyk" : "Kółko";
    },
    reset: () => initialState,
    setTimeLeft(state, action) {
      state.timeLeft = action.payload;
    },
    resetTime: (state, action) => {
      state.timeLeft = initialState.timeLeft;
    },
  },
});

export const { setFieldFigure, toogleTurn, finish, setDraw, setWinner, reset } =
  boardSlice.actions;
export default boardSlice.reducer;
