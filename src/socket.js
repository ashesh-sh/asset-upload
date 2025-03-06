import { io } from "socket.io-client";

const hrDevUrl = import.meta.env.VITE_HR_DEV;
const hrProdUrl = import.meta.env.VITE_HR_PROD;

let chatBaseUrl = "";
const environment = localStorage.getItem("env");
switch (environment) {
  case "hrDev":
    chatBaseUrl = hrDevUrl;
    break;
  case "hrProd":
    chatBaseUrl = hrProdUrl;
    break;

  default:
    chatBaseUrl = "";
    break;
}

export const socket = io(chatBaseUrl, {
  path: "/api/v1/chat/socket.io",
  transports: ["websocket"],
  auth: {
    token: localStorage.getItem("token"),
  },
});
