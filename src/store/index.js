import { configureStore } from "@reduxjs/toolkit";
import adminSlice from "./admin/admin-slice";
import chatSlice from "./chat/chat-slice";
import loginSlice from "./login/login-slice";
import userSlice from "./user/user-slice";
import transactionSlice from "./transaction/transaction-slice";
import playerSlice from "./player/player-slice";
import reportsSlice from "./reports/reports-slice";
import gameRecordsSlice from "./game-records/game-records-slice";
import gameListSlice from "./games-list/games-list-slice";
import gameVersionSlice from "./game-version/game-version-slice.js";
import serverLogSlice from "./server-logs/server-log-slice.js";

const store = configureStore({
  reducer: {
    admin: adminSlice.reducer,
    chat: chatSlice.reducer,
    login: loginSlice.reducer,
    user: userSlice.reducer,
    player: playerSlice.reducer,
    transaction: transactionSlice.reducer,
    reports: reportsSlice.reducer,
    gameRecords: gameRecordsSlice.reducer,
    gameList: gameListSlice.reducer,
    gameVersion: gameVersionSlice.reducer,
    serverLog: serverLogSlice.reducer,
  },
});

export default store;
