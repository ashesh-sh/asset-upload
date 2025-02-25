import React, { useEffect, useState } from "react";
import LeftAside from "./components/LeftAside";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import axiosInstance from "./config/axios.config";
import { Helmet } from "react-helmet";
import s7logo from "./assets/images/s7-logo.png";
import sslogo from "./assets/images/ss-logo.png";
import TerminalModal from "./components/Modals/TerminalModal";
import { loginActions } from "./store/login/login-slice";
function Layout({ children }) {
  const location = useLocation();
  const { id } = useParams();
  const { token } = useSelector((state) => state.login);
  const [darkMode, setDarkMode] = useState(false);

  const [isTerminalOpen, setTerminalOpen] = useState(false);
  const [isMinimized, setMinimized] = useState(false);
  const handleKeyPress = (event) => {
    if (event.keyCode === 192) {
      setTerminalOpen((isTerminalOpen) => !isTerminalOpen);
      setMinimized(false);
    }
  };
  const dispatch = useDispatch();
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    setDarkMode(theme === "dark");
    document.addEventListener("keydown", handleKeyPress);
    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, []);
  const navigate = useNavigate();
  if (token) {
    axiosInstance.interceptors.request.use(
      (config) => {
        if (token) {
          config.headers.authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        if (error) {
          console.error("✉️ ", error);
        }
        return Promise.reject(error);
      }
    );
  }
  axiosInstance.interceptors.response.use(
    (config) => {
      return config;
    },
    (error) => {
      if (error.response.status == 401) {
        dispatch(loginActions.logOut());
        navigate("/login");
      }
      return Promise.reject(error);
    }
  );
  const headTag = document.getElementById("dark-mode");

  const toggleDarkMode = (e) => {
    setDarkMode((prevDarkMode) => !prevDarkMode);
  };
  const minimizeHandler = () => {
    setMinimized((isMinimized) => !isMinimized);
  };
  if (location.pathname == "/login") {
    return children;
  }
  let plat = "";
  let logo = "";
  const environment = localStorage.getItem("env");
  switch (environment) {
    case "hrDev":
      plat = "Heist Room Dev";
      logo = s7logo;
      break;
    case "hrProd":
      plat = "Super7 Production";
      logo = s7logo;
      break;
    case "ss-dev":
      plat = "Sweepstake Dev";
      logo = sslogo;
      break;
    case "ss-prod":
      plat = "Sweepstake Production";
      logo = sslogo;
      break;

    default:
      plat = "Super 7 Dev";
      break;
  }

  return (
    <>
      <Helmet>
        {location.pathname.startsWith("/chat") ? (
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, shrink-to-fit=no"
          />
        ) : (
          <meta name="viewport" content="width=1280" />
        )}
        {darkMode
          ? headTag.classList.add("dark")
          : headTag.classList.remove("dark")}
        <title>
          {plat}
          {location.pathname == "/" ? "/dashboard" : location.pathname}
        </title>
        <link rel="icon" href={logo} />
      </Helmet>
      <Navbar toggleDarkMode={toggleDarkMode} />
      <TerminalModal
        open={isTerminalOpen}
        isMinimized={isMinimized}
        minimizeHandler={minimizeHandler}
        toggleModal={() => setTerminalOpen(false)}
      />
      <div className="flex md:h-[calc(100svh-84px)] h-[100svh] dark:bg-primary-950">
        {!location.pathname.startsWith("/chat") && <LeftAside />}
        {!location.pathname.startsWith("/chat") ? (
          <div className="flex my-5 gap-2 w-full px-2">{children}</div>
        ) : (
          children
        )}
      </div>
    </>
  );
}

export default Layout;
