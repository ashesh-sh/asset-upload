import { current } from "@reduxjs/toolkit";
import axios from "../../config/axios.config";
import { gameRecordsActions } from "./game-records-slice";
// import { toast } from "react-toastify";
export const getGameRecords =
  ({ currentPage, id }) =>
    async (dispatch) => {
      let baseURL = `/player/game-records/${id}?page=${currentPage}`;
      try {
        const { data } = await axios.get(baseURL);
        console.log(data);
        dispatch(
          gameRecordsActions.updateGameRecords({
            gameRecords: data.data,
            totalGameRecords: data.gameRecordsCount,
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
