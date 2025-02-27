import React from "react";
import { Icon } from "@iconify/react";
import translateLang from "../config/locale";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import s7logo from "../assets/images/s7-logo.png";
import sslogo from "../assets/images/ss-logo.png";
import cwlogo from "../assets/images/cw-logo.png";

function Navbar({ toggleDarkMode }) {
  const { adminDetails } = useSelector((state) => state.admin);
  let logo = "";
  let platform = "Super7 (Dev)";
  const environment = localStorage.getItem("env");
  switch (environment) {
    case "s7-dev":
      platform = "Super7 (Dev)";
      logo = s7logo;
      break;
    case "s7-prod":
      platform = "Super7 (Prod)";
      logo = s7logo;
      break;
    case "ss-dev":
      platform = "Sweepstake (Dev)";
      logo = sslogo;
      break;
    case "ss-staging":
      platform = "Sweepstake (Dev)";
      logo = sslogo;
      break;
    case "ss-prod":
      platform = "Sweepstake (Prod)";
      logo = sslogo;
      break;
    case "cw-dev":
      platform = "Casino World (Dev)";
      logo = cwlogo;
      break;
    case "cw-prod":
      platform = "Casino World (Prod)";
      logo = cwlogo;
      break;
  }
  const languageChangeHandler = (e) => {
    localStorage.setItem("language", e.target.value);

    window.location.reload();
  };

  return (
    <nav className="md:py-4 py-0 shadow-md w-screen px-2 dark:bg-primary-900">
      <div className="justify-between hidden md:flex">
        <Link to="/">
          <div className="logo flex items-center mx-auto md:mx-0 gap-2 transition-all">
            <img src={logo} className="w-12" alt="Logo" />
            <h1 className="text-3xl font-black dark:text-white">{platform}</h1>
          </div>
        </Link>
        <div className="md:flex items-center gap-4 hidden">
          <div className="lang relative ">
            <select
              name="lang"
              id="lang"
              value={localStorage.getItem("language") ?? "en"}
              className="form-select rounded-xl"
              onChange={languageChangeHandler}
            >
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </div>
          <Icon
            icon="line-md:light-dark"
            className="text-3xl text-white cursor-pointer mx-2 bg-primary-600 p-2 rounded-full"
            onClick={toggleDarkMode}
          />
          {/* <Link to="/chat">
            <div className="chat relative">
              <Icon
                icon="fluent:chat-20-filled"
                className="text-4xl text-primary-600"
              />
              <div className="notification bg-red-600 animate-bounce absolute"></div>
            </div>
          </Link> */}

          <div className="btn bg-secondary-500 text-white font-bold">
            <span>
              {translateLang("balance")}: {adminDetails?.balance}
            </span>
          </div>

          <div className="profile flex items-center gap-4">
            <Icon
              icon="mdi:user-circle"
              className="text-5xl text-primary-600"
            />

            <div className="dark:text-white">
              <h1 className="text-xl font-bold">{adminDetails?.username}</h1>
              <p className="uppercase">({adminDetails?.accountType})</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
