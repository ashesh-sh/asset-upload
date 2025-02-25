import { io } from "socket.io-client";

const URL = "https://microapi.super7.us";

export const socket = io(URL, {
  path: "/api/v1/chat/socket.io",
  transports: ["websocket"],
  auth: {
    token: localStorage.getItem("token"),
  },
});
