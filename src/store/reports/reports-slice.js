import { createSlice } from "@reduxjs/toolkit";

const reportsSlice = createSlice({
  name: "reports",
  initialState: {
    reportDetails: [],
    isLoading: false,
    gameReports: [],
    reportsSummary: {
      startDate: "",
      endDate: "",
      username: "",
      level: "",
      totalRecharged: "",
      totalRedeemed: "",
      totalIncome: "",
      holding: 0,
    },
  },
  reducers: {
    updateLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    updateReports: (state, action) => {
      state.reportDetails = action.payload.reportsDetails;
      state.reportsSummary = action.payload.reportsSummary;
      state.isLoading = false;
    },
    updateGameReports: (state, action) => {
      state.gameReports = action.payload;
      state.isLoading = false;
    },
  },
});

export const reportsActions = reportsSlice.actions;
export default reportsSlice;
