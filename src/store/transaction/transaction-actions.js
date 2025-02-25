import { current } from "@reduxjs/toolkit";
import axios from "../../config/axios.config";
import { transactionActions } from "./transaction-slice";
// import { toast } from "react-toastify";
export const getTransactions =
  ({ currentPage, searchValue, startDate, endDate, isAdmin }) =>
    async (dispatch) => {
      let baseURL = `/${isAdmin ? "admin" : "player"
        }/report/transaction`;
      const dateRange = { start: startDate.toISOString(), end: endDate.toISOString() };
      const pagination = { limit: 20, offset: (currentPage - 1) * 20 };
      try {
        dispatch(transactionActions.updateLoading(true));
        const { data } = await axios.post(baseURL, { searchText: searchValue, dateRange, pagination });
        dispatch(
          transactionActions.updateTransactions({
            transactions: data.data.rows,
            totalTransactions: data.data.count,
          })
        );
      } catch (err) {
        console.log(err);
        const { data, status } = err.response;
        if (status !== 500) {
          return { message: data.message, status };
        }
        console.log(
          "Internal Server Error !! Please Render it to different component"
        );
      }
    };
