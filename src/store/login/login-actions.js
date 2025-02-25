import { toast } from "react-toastify";
import axios from "../../config/axios.config";
import { loginActions } from "./login-slice";
import axiosInstance from "../../config/axios.config";

export const getCaptcha = () => async (dispatch) => {
  try {
    const { data } = await axios.get(`/admin/auth/login-captcha`);
    console.log(data);
    dispatch(loginActions.updateCaptcha(data.data.text));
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

export const login = (body) => async (dispatch) => {
  try {
    const response = await axios.post("/admin/auth/sign-in", body);
    const data = await response.data;
    dispatch(loginActions.updateLoginData(data.data.token));
    axiosInstance.interceptors.request.use(
      (config) => {
        if (token) {
          config.headers.authorization = `Bearer ${data.data.token}`;
        }
        return config;
      },
      (error) => {
        if (DEBUG) {
          console.error("✉️ ", error);
        }
        return Promise.reject(error);
      }
    );
  } catch (error) {
    const data = await error?.response?.data;
    toast.error(data?.errors[0]?.message);

    dispatch(loginActions.updateErrors(data.errors));
  }
};
