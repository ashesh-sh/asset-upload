import "./App.css";
// import Chat from "./pages/Chat";
import Settings from "./pages/Settings";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Reports from "./pages/Reports";
import TransactionRecord from "./pages/TransactionRecord";
import Layout from "./Layout";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Admin from "./pages/Admin";
import Player from "./pages/Player";
import TransactionRecordPlayer from "./pages/TransactionRecordPlayer";
import GameReports from "./pages/GameReports";
import DownloadCount from "./pages/DownloadCount";
import AssetUpload from "./pages/AssetUpload";
import GameList from "./pages/GameList";
import GameVersion from "./pages/GameVersion.jsx";
import ServerLogs from "./pages/ServerLog.jsx";
import ApkFileUploader from "./pages/ApkUpload.jsx";

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col h-[100svh] w-full">
        <Layout>
          <Routes>
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<Admin />} />
              <Route path="/games-management" element={<GameList />} />
              <Route path="/assets" element={<AssetUpload />} />
              <Route path="/apk" element={<ApkFileUploader />} />
              <Route path="/game-reports" element={<GameReports />} />
              <Route path="/player" element={<Player />} />
              <Route path="/transaction" Component={TransactionRecord} />
              <Route
                path="/transaction-player"
                Component={TransactionRecordPlayer}
              />
              <Route path="/reports" Component={Reports} />
              <Route path="/game-version" Component={GameVersion} />
              <Route path="/settings" Component={Settings} />
              {/*<Route path="/chat" Component={Chat} />*/}
              <Route path="/download-count" Component={DownloadCount} />
              <Route path="/server-logs" element={<ServerLogs />} />
            </Route>

            <Route path="/login" Component={Login} />
          </Routes>
        </Layout>
      </div>
    </BrowserRouter>
  );
}

export default App;
