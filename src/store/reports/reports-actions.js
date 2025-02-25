import { current } from "@reduxjs/toolkit";
import axios from "../../config/axios.config";
import { reportsActions } from "./reports-slice";
// import { toast } from "react-toastify";
export const getReports =
  ({ searchValue, startDate, endDate }) =>
  async (dispatch) => {
    let baseURL = `/admin/reports?&id=${searchValue}&startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}`;
    try {
      dispatch(reportsActions.updateLoading(true));
      const { data } = await axios.get(baseURL);
      dispatch(
        reportsActions.updateReports({
          reportsDetails: data.allReports,
          reportsSummary: data.adminReport,
        })
      );
    } catch (err) {
      console.log(err);
    }
  };
export const getGameReports =
  ({ startDate, endDate }) =>
  async (dispatch) => {
    let baseURL = `/admin/gameReports?startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}`;
    try {
      dispatch(reportsActions.updateLoading(true));
      const { data } = await axios.get(baseURL);
      dispatch(reportsActions.updateGameReports(data));
    } catch (err) {
      console.log(err);
    }
  };
export const getReportById =
  ({ id, startDate, endDate }) =>
  async (dispatch) => {
    let baseURL = `/admin/report?&id=${id}&startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}`;
    try {
      dispatch(reportsActions.updateLoading(true));
      const { data } = await axios.get(baseURL);
      dispatch(
        reportsActions.updateReports({
          reportsSummary: data.adminReport,
          reportsDetails: [],
        })
      );
    } catch (err) {
      console.log(err);
    }
  };
