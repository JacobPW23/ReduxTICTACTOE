import { configureStore } from "@reduxjs/toolkit";
import boardReducer from "./reducers/boardReducer.js";
export const store = configureStore({
  reducer: {
    board: boardReducer,
  },
});
