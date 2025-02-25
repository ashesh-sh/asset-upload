import { playerActions } from "./player-slice";
import axios from "../../config/axios.config";
import { toast } from "react-toastify";
// import { toast } from "react-toastify";
export const getPlayers =
  (currentPage = 1, searchValue = "") =>
  async (dispatch) => {
    try {
      dispatch(playerActions.updateLoading(true));
      const { data, status } = await axios.get(
        `/player/list?page=${currentPage}&search=${searchValue}`
      );
      dispatch(
        playerActions.updateUsers({
          players: data.data,
          totalPlayers: data.playerCount,
        })
      );
    } catch (err) {
      console.log(
        "Internal Server Error !! Please Render it to different component"
      );
    }
  };
export const getPlayerById = (user) => async (dispatch) => {
  try {
    const { data, status } = await axios.get(`/player/${user.id}`);
    console.log(data);
    dispatch(
      playerActions.updateSelectedUser({
        ...data.data,
        lastLogin: user.lastLogin,
        accountType: user.account_type,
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
export const rechargePlayer = (body) => async (dispatch) => {
  try {
    dispatch(playerActions.updateSaveLoading(true));
    const { data, status } = await axios.post(`/player/recharge`, body);
    console.log(data);
    toast.success("Recharged Successfully");
    dispatch(playerActions.updateSaveLoading(false));
    dispatch(playerActions.updateSingleUser(true));
  } catch (err) {
    const { data, status } = err.response;
    dispatch(playerActions.updateSaveLoading(false));
    toast.error(data?.errors[0]?.message);
  }
};
export const redeemPlayer = (body) => async (dispatch) => {
  try {
    dispatch(playerActions.updateSaveLoading(true));
    const { data, status } = await axios.post(`/player/redeem`, body);
    dispatch(playerActions.updateSaveLoading(false));
    toast.success("Redeemed Successfully");
    dispatch(playerActions.updateSingleUser(true));
  } catch (err) {
    const { data, status } = err.response;
    dispatch(playerActions.updateSaveLoading(false));
    toast.error(data?.errors[0]?.message);
  }
};
export const resetPlayerPassword = (body) => async (dispatch) => {
  try {
    dispatch(playerActions.updateSaveLoading(true));
    const { data, status } = await axios.post(`/player/reset-password`, body);
    console.log(data);
    toast.success("Password Changed Successfully");
    dispatch(playerActions.updateSaveLoading(false));
    dispatch(playerActions.updateSingleUser(true));
  } catch (err) {
    const { data, status } = err.response;
    dispatch(playerActions.updateSaveLoading(false));
    toast.error(data?.errors[0]?.message);
  }
};
export const createPlayer = (body) => async (dispatch) => {
  try {
    dispatch(playerActions.updateSaveLoading(true));
    const { data, status } = await axios.post(`/player/create`, body);
    console.log(data);
    toast.success("Player Created Successfully");
    dispatch(playerActions.updateSingleUser(true));
    dispatch(playerActions.updateSaveLoading(false));
  } catch (err) {
    const { data, status } = err.response;
    dispatch(playerActions.updateSaveLoading(false));
    toast.error(data?.errors[0]?.message);
  }
};
