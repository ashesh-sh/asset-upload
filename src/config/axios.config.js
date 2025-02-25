import axios from "axios";

const s7DevUrl = import.meta.env.VITE_S7_DEV;
const s7ProdUrl = import.meta.env.VITE_S7_PROD;
const ssDevUrl = import.meta.env.VITE_SS_DEV;
const ssProdUrl = import.meta.env.VITE_SS_PROD;

let api = "";
const environment = localStorage.getItem("env");
switch (environment) {
  case "s7-dev":
    api = s7DevUrl;
    break;
  case "s7-prod":
    api = s7ProdUrl;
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
