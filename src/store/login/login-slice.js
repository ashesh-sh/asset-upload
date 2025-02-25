import { createSlice } from "@reduxjs/toolkit";

const loginSlice = createSlice({
  name: "login",
  initialState: {
    captcha: null,
    errors: [],
    isAuthenticated: localStorage.getItem("token") ? true : false,
    token: localStorage.getItem("token"),
  },
  reducers: {
    updateCaptcha: (state, action) => {
      state.captcha = action.payload;
    },
    updateLoginData: (state, action) => {
      localStorage.setItem("token", action.payload);
      state.isAuthenticated = true;
      state.token = action.payload;
      state.errors = [];
      window.location.reload();
    },
    updateErrors: (state, action) => {
      state.errors = action.payload;
    },
    logOut: (state, action) => {
      localStorage.removeItem("token");
      state.isAuthenticated = false;
      state.token = null;
    },
  },
});

export const loginActions = loginSlice.actions;
export default loginSlice;
