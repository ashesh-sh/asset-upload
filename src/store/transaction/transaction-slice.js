import { createSlice } from '@reduxjs/toolkit';

const transactionSlice = createSlice({
  name: 'transaction',
  initialState: {
    transactions: [],
    isLoading: false,
    totalTransactions: 0,
  },
  reducers: {
    updateLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    updateTransactions: (state, action) => {
      state.transactions = action.payload.transactions;
      state.totalTransactions = action.payload.totalTransactions;
      state.isLoading = false;
    },
  },
});

export const transactionActions = transactionSlice.actions;
export default transactionSlice;
