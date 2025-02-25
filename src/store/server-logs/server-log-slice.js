import { createSlice } from "@reduxjs/toolkit";

const serverLogSlice = createSlice({
    name: "server-logs",
    initialState: {
        logsLoading: false,
        isLoading: false,
        selectedLog: null,
        logs: [],
        totalLogs: 0,
        isUpdated: false,
        saveLoading: false,
    },
    reducers: {
        updateLogs: (state, action) => {
            state.logs = action.payload.logs;
            state.totalLogs = action.payload.count;
            state.logsLoading = false;
        },
        updateLoading: (state, action) => {
            state.isLoading = true;
        },
        updateSelectedLog: (state, action) => {
            state.selectedLog = action.payload;
        },
        updateLogsLoading: (state, action) => {
            state.logsLoading = action.payload;
        },
}});

export const serverLogActions = serverLogSlice.actions;
export default serverLogSlice;
