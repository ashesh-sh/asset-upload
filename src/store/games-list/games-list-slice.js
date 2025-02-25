import { createSlice } from "@reduxjs/toolkit";

const gameListSlice = createSlice({
    name: "games-list",
    initialState: {
        gameList: [],
        isLoading: false,
        saveLoading: false,
        updateStatus: false
    },
    reducers: {
        updateGameList: (state, action) => {
            state.gameList = action.payload;
            state.isLoading = false
        },
        updateLoading: (state, action) => {
            state.isLoading = action.payload;
        },
        updateSaveLoading: (state, action) => {
            state.saveLoading = action.payload
        },
        updateSaveStatus: (state, action) => {
            state.updateStatus = action.payload;
        }
    },
});

export const gameActions = gameListSlice.actions;
export default gameListSlice;
