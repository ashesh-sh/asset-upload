import { createSlice } from '@reduxjs/toolkit';

const gameRecordsSlice = createSlice({
  name: 'game-records',
  initialState: {
    gameRecords: [],
    totalGameRecords: 0,
  },
  reducers: {
    updateGameRecords: (state, action) => {
      state.gameRecords = action.payload.gameRecords;
      state.totalGameRecords = action.payload.totalGameRecords;
    },
  },
});

export const gameRecordsActions = gameRecordsSlice.actions;
export default gameRecordsSlice;
