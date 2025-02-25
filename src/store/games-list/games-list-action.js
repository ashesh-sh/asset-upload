
import { toast } from "react-toastify";
import axios from "../../config/axios.config";
import { gameActions } from "./games-list-slice";
export const getGamesList =
    (searchValue = "") =>
        async (dispatch) => {
            try {
                dispatch(gameActions.updateLoading(true));
                const { data } = await axios.post(
                    `/games/list`, {
                    searchText: searchValue
                }
                );
                dispatch(
                    gameActions.updateGameList(data.data.rows)
                );
            } catch (err) {
                console.log(
                    "Internal Server Error !! Please Render it to different component"
                );
            }
        };

export const createGames =
    (body) =>
        async (dispatch) => {
            try {
                dispatch(gameActions.updateSaveLoading(true));
                const { data, status } = await axios.post(
                    `/games`, body
                );
                dispatch(gameActions.updateSaveLoading(false));
                dispatch(gameActions.updateSaveStatus(true));
                toast.success('Game Created Successfully')
            } catch (err) {

                console.log(
                    "Internal Server Error !! Please Render it to different component"
                );
                const response = await err.response;
                dispatch(gameActions.updateSaveLoading(false))
                toast.error(response.errors[0].message)
            }
        };
export const updateGames =
    (id, body) =>
        async (dispatch) => {
            try {
                dispatch(gameActions.updateSaveLoading(true));
                await axios.put(
                    `/games/${id}`, body
                );
                dispatch(gameActions.updateSaveLoading(false));
                dispatch(gameActions.updateSaveStatus(true));
                toast.success(`Game Updated Successfully`)
            } catch (err) {

                console.log(
                    "Internal Server Error !! Please Render it to different component"
                );
                const response = await err.response;
                toast.error(response.errors[0].message)
            }
        };
