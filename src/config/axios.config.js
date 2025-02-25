import axios from "axios";

const hrDevUrl = import.meta.env.VITE_HR_DEV;
const hrProdUrl = import.meta.env.VITE_HR_PROD;
const ssDevUrl = import.meta.env.VITE_SS_DEV;
const ssProdUrl = import.meta.env.VITE_SS_PROD;

let api = "";
const environment = localStorage.getItem("env");
switch (environment) {
  case "hr-dev":
    api = hrDevUrl;
    break;
  case "hr-prod":
    api = hrProdUrl;
    break;
  case "ss-dev":
    api = ssDevUrl;
    break;
  case "ss-prod":
    api = ssProdUrl;
    break;

  default:
    api = s7DevUrl;
    break;
}
// const api = "https://super..us/api/v1";

const token = localStorage.getItem("token");

const instance = axios.create({
  baseURL: api,
  withCredentials: true,
});

export default instance;
