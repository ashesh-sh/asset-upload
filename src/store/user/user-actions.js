import { userActions } from "./user-slice";
import axios from "../../config/axios.config";
import { toast } from "react-toastify";
// import { toast } from "react-toastify";
export const getUsers =
  (currentPage = 1, searchValue = "") =>
  async (dispatch) => {
    try {
      dispatch(userActions.updateUsersLoading(true));
      const { data, status } = await axios.get(
        `/admin/list?page=${currentPage}&search=${searchValue}`
      );
      dispatch(
        userActions.updateUsers({
          users: data.data,
          totalUsers: data.adminCount,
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
export const getUserById = (user) => async (dispatch) => {
  try {
    const { data, status } = await axios.get(`/admin/${user.id}`);
    console.log(data);
    dispatch(
      userActions.updateSelectedUser({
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
export const getCreatedAdmin = (id) => async (dispatch) => {
  try {
    dispatch(userActions.updateNestedUsers({ id, isLoading: true, users: [] }));
    const { data, status } = await axios.get(`/admin/created/${id}`);
    console.log(data);
    dispatch(
      userActions.updateNestedUsers({
        id: id,
        users: data.data,
        isLoading: false,
        isActive: true,
      })
    );
  } catch (err) {
    toast.error("Something went wrong");
  }
};
export const rechargeUser = (body) => async (dispatch) => {
  try {
    const { data, status } = await axios.post(`/admin/recharge`, body);
    console.log(data);
    toast.success("Recharged Successfully");
    dispatch(userActions.updateSingleUser(true));
  } catch (err) {
    const { data, status } = err.response;
    if (status !== 500) {
      return { message: data.message, status };
    }
    toast.error(data?.errors[0]?.message);
    console.log(
      "Internal Server Error !! Please Render it to different component"
    );
  }
};
export const redeemUser = (body) => async (dispatch) => {
  try {
    const { data, status } = await axios.post(`/admin/redeem`, body);
    console.log(data);
    toast.success("Redeemed Successfully");
    dispatch(userActions.updateSingleUser(true));
  } catch (err) {
    const { data, status } = err.response;
    if (status !== 500) {
      return { message: data.message, status };
    }
    toast.error(data?.errors[0]?.message);
    console.log(
      "Internal Server Error !! Please Render it to different component"
    );
  }
};
export const resetPassword = (body) => async (dispatch) => {
  try {
    const { data, status } = await axios.post(`/admin/reset-password`, body);
    console.log(data);
    toast.success("Password Changed Successfully");
    dispatch(userActions.updateSingleUser(true));
  } catch (err) {
    const { data, status } = err.response;
    if (status !== 500) {
      return { message: data.message, status };
    }
    toast.error(data?.errors[0]?.message);
    console.log(
      "Internal Server Error !! Please Render it to different component"
    );
  }
};
export const createUser = (body) => async (dispatch) => {
  try {
    dispatch(userActions.updateSaveLoading(true));
    const { data, status } = await axios.post(`/admin/create`, body);
    console.log(data);
    toast.success("User Created Successfully");
    dispatch(userActions.updateSaveLoading(false));
  } catch (err) {
    const { data, status } = err.response;

    dispatch(userActions.updateSaveLoading(false));

    toast.error(data?.errors[0]?.message);
    console.log(
      "Internal Server Error !! Please Render it to different component"
    );
  }
};
export const updateHolding = (body) => async (dispatch) => {
  try {
    dispatch(userActions.updateSaveLoading(true));
    const { data, status } = await axios.post(`/admin/editHolding`, body);
    toast.success("Holding Updated Successfully");
    dispatch(userActions.updateSingleUser(true));
    dispatch(userActions.updateSaveLoading(false));
  } catch (err) {
    const { data, status } = err.response;
    dispatch(userActions.updateSaveLoading(false));
    toast.error(data?.errors[0]?.message);
  }
};
