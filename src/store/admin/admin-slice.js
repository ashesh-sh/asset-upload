import { createSlice } from "@reduxjs/toolkit";

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    adminDetails: JSON.parse(localStorage.getItem("admin-details")),
    isLoading: false,
    saveLoading: false,
  },
  reducers: {
    updateAdminDetails: (state, action) => {
      localStorage.setItem("admin-details", JSON.stringify(action.payload));
      state.adminDetails = action.payload;
      state.isLoading = false;
    },
    updateLoading: (state, action) => {
      state.isLoading = true;
    },
    updateSaveLoading: (state, action) => {
      state.saveLoading = action.payload;
    },
    logout: (state, action) => {
      state.adminDetails = null;
    },
  },
});

export const adminActions = adminSlice.actions;
export default adminSlice;
