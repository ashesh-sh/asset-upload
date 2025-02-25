import { createSlice } from "@reduxjs/toolkit";

const gameVersionSlice = createSlice({
    name: "games-list",
    initialState: {
        gameVersion: {},
        isLoading: false,
        saveLoading: false,
        updateStatus: false
    },
    reducers: {
        updateGameVersion: (state, action) => {
            state.gameVersion = action.payload;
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

export const gameVersionAction = gameVersionSlice.actions;
export default gameVersionSlice;
