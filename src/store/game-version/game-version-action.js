
import { toast } from "react-toastify";
import axios from "../../config/axios.config";
import { gameVersionAction } from "./game-version-slice";
export const getGameVersion =
    () =>
        async (dispatch) => {
            try {
                dispatch(gameVersionAction.updateLoading(true));
                const { data } = await axios.get(
                    `/games/game-version`
                );
                dispatch(
                    gameVersionAction.updateGameVersion(data.data)
                );
            } catch (err) {
                console.log(
                    "Internal Server Error !! Please Render it to different component"
                );
            }
        };

export const updateGameVersion =
    (body) =>
        async (dispatch) => {
            try {
                dispatch(gameVersionAction.updateSaveLoading(true));
                await axios.put(
                    `/games/version`, body
                );
                dispatch(gameVersionAction.updateSaveLoading(false));
                dispatch(gameVersionAction.updateSaveStatus(true));
                toast.success(`Game Updated Successfully`)
            } catch (err) {

                console.log(
                    "Internal Server Error !! Please Render it to different component"
                );
                const response = await err.response;
                toast.error(response.errors[0].message)
            }
        };
