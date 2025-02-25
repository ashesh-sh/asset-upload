import { serverLogActions } from "./server-log-slice.js";
import axios from "../../config/axios.config";
import { toast } from "react-toastify";

export const getLogs =
    (currentPage = 1, searchValue = "") =>
        async (dispatch) => {
            try {
                const searchText = searchValue;
                const pagination = { limit: 20, offset: (currentPage - 1) * 20 };
                dispatch(serverLogActions.updateLogsLoading(true));
                const { data, status } = await axios.post(
                    `/admin/server-log`,{pagination, searchText}
                );
                dispatch(
                    serverLogActions.updateLogs({
                        logs: data.data.rows,
                        count: data.data.count,
                    })
                );
            } catch (err) {
                const { data, status } = err.response;
                if (status !== 500) {
                    return { message: data.message, status };
                }

                console.log(
                    "Internal Server Error !! Please Render it to different component"
                );
            }
        };
