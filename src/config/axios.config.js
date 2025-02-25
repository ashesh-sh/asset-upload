import axios from "axios";

const hrDevUrl = import.meta.env.VITE_HR_DEV;
const hrProdUrl = import.meta.env.VITE_HR_PROD;
const ssDevUrl = import.meta.env.VITE_SS_DEV;
const ssProdUrl = import.meta.env.VITE_SS_PROD;

let api = "";
const environment = localStorage.getItem("env");
switch (environment) {
  case "hrDev":
    api = hrDevUrl;
    break;
  case "hrProd":
    api = hrProdUrl;
    break;
  case "ss-dev":
    api = ssDevUrl;
    break;
  case "ss-prod":
    api = ssProdUrl;
    break;

  default:
    api = hrDevUrl;
    break;
}

const token = localStorage.getItem("token");

console.log(api, 'API')
const instance = axios.create({
  baseURL: api,
  withCredentials: true,
});

export default instance;
