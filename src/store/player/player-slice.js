import { createSlice } from '@reduxjs/toolkit';

const playerSlice = createSlice({
  name: 'player',
  initialState: {
    isLoading: false,
    selectedPlayer: null,
    players: [],
    totalPlayers: 0,
    isPlayerUpdated: false,
    savePlayerLoading: false,
  },
  reducers: {
    updateUsers: (state, action) => {
      state.players = action.payload.players;
      state.totalPlayers = action.payload.totalPlayers;
      state.isLoading = false;
    },
    updateLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    updateSelectedUser: (state, action) => {
      state.selectedPlayer = action.payload;
    },
    updateSingleUser: (state, action) => {
      state.isPlayerUpdated = action.payload;
    },
    updateSaveLoading: (state, action) => {
      state.savePlayerLoading = action.payload;
    },
  },
});

export const playerActions = playerSlice.actions;
export default playerSlice;
