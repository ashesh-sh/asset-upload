import { adminActions } from "./admin-slice";
import axios from "../../config/axios.config";
import { toast } from "react-toastify";
// import { toast } from "react-toastify";
export const getCurrentAdminDetails = (hideLoading) => async (dispatch) => {
  try {
    !hideLoading && dispatch(adminActions.updateLoading());
    const { data } = await axios.get(`/admin/profile`);
    dispatch(adminActions.updateAdminDetails(data.data));
  } catch (err) {
    console.log(err);
  }
};


export const changePassword = (body) => async (dispatch) => {
  try {
    dispatch(adminActions.updateSaveLoading(true));
    const { data, status } = await axios.post(`/admin/change-password`, body);
    toast.success("Password Changed Successfully");
    dispatch(adminActions.updateSaveLoading(false));
  } catch (err) {
    const { data, status } = await err.response;
    dispatch(adminActions.updateSaveLoading(false));
    toast.error(data?.errors[0]?.message);
  }
};
