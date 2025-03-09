import { Icon } from "@iconify/react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import translateLang from "../config/locale";
import { loginActions } from "../store/login/login-slice";
import { adminActions } from "../store/admin/admin-slice";

function LeftAside() {
  const location = useLocation();
  const dispatch = useDispatch();
  const logOutHandler = () => {
    dispatch(adminActions.logout());
    dispatch(loginActions.logOut());
  };
  const links = [
    {
      icon: <Icon icon="mdi:users" className="text-2xl" />,
      title: "Dashboard",
      path: "/",
      disabled: false,
    },
    {
      icon: <Icon icon="mdi:games" className="text-2xl" />,
      title: "Games Management",
      path: "/games-management",
      disabled: false,
    },
    {
      icon: <Icon icon="mdi:file" className="text-2xl" />,
      title: "Asset Upload",
      path: "/assets",
      disabled: false,
    },
    {
      icon: <Icon icon="icons8:upload-2" className="text-2xl" />,
      title: "APK Upload",
      path: "/apk",
      disabled: false,
    },
    {
      icon: <Icon icon="icon-park-outline:file-hash" className="text-2xl"/>,
      title: "Game Version",
      path: "/game-version",
      disabled: false,
    },
    {
      icon: <Icon icon="fa-solid:exclamation-triangle" className="text-2xl"/>,
      title: "Server Logs",
      path: "/server-logs",
      disabled: false,
    },

    {
      icon: <Icon icon="uil:setting" className="text-2xl" />,
      title: translateLang("settings"),
      path: "/settings",
      disabled: false,
    },
  ];
  return (
    <aside className="flex flex-col divide-y min-w-fit shadow-md justify-between p-5 ml-2 my-5 border-2 rounded-md grow dark:bg-primary-900 dark:text-white">
      <div className="top">
        {links
          .filter((link) => !link.disabled)
          .map((link, index) => {
            return (
              <Link key={index} to={link.path}>
                <div
                  className={`${
                    location.pathname == link.path &&
                    "bg-primary-600 text-white"
                  } p-3 my-2  flex gap-2 items-center rounded-md cursor-pointer`}
                  key={index}
                >
                  {link.icon}
                  <span className="text-md font-bold">{link.title}</span>
                </div>
              </Link>
            );
          })}
      </div>

      <div
        className="flex p-3 my-2 gap-2 items-center btn bg-danger-500 hover:bg-danger-600 text-white "
        onClick={logOutHandler}
      >
        <Icon icon="majesticons:logout" className="text-2xl" />
        <span className="text-md font-bold">{translateLang("logout")}</span>
      </div>
    </aside>
  );
}

export default LeftAside;
