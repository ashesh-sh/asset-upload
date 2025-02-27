import React from "react";
import { Icon } from "@iconify/react";

const platform = localStorage.getItem("env");
if (!platform) {
  localStorage.setItem("env", "hrDev");
  window.location.reload();
}

function ChooseProductModal({ open, platformCheckHandler }) {
  return (
    <>
      {open && (
        <div className="fixed inset-0">
          <div className="overlay bg-black opacity-80 absolute inset-0 -z-1"></div>
          <div className="card bg-white dark:bg-dark-900 dark:text-dark-400 px-5 shadow-md border-2 border-cyan-500 dark:border-dark-600 rounded-md absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col divide-y w-1/2">
            <h2 className="text-xl font-black dark:text-white text-center py-2">
              Choose a Product
            </h2>
            <ul className="grid w-full gap-6 md:grid-cols-2">
              <li>
                <input
                  type="radio"
                  id="hrProd"
                  name="platform"
                  value="hrProd"
                  className="hidden peer"
                  onChange={() => {
                    localStorage.setItem("env", "hrProd");
                    window.location.reload();
                  }}
                  required
                />
                <label
                  htmlFor="hrProd"
                  className="inline-flex items-center justify-between w-full p-5 text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer dark:hover:text-gray-300 dark:border-gray-700 dark:peer-checked:text-white peer-checked:border-primary-600 peer-checked:text-primary-600 hover:text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:bg-primary-800 dark:hover:bg-primary-700"
                >
                  <div className="block">
                    <div className="w-full text-lg font-semibold">
                      HeistRoom (PROD)
                    </div>
                  </div>
                  {platform === "hrProd" && (
                    <Icon icon="mdi:tick" className="text-2xl" />
                  )}
                </label>
              </li>
              <li>
                <input
                  type="radio"
                  id="hrDev"
                  name="platform"
                  value="hrDev"
                  className="hidden peer"
                  onChange={() => {
                    localStorage.setItem("env", "hrDev");
                    window.location.reload();
                  }}
                  required
                />
                <label
                  htmlFor="hrDev"
                  className="inline-flex items-center justify-between w-full p-5 text-gray-500 bg-white border border-gray-200 rounded-lg cursor-pointer dark:hover:text-gray-300 dark:border-gray-700 dark:peer-checked:text-white peer-checked:border-primary-600 peer-checked:text-primary-600 hover:text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:bg-primary-800 dark:hover:bg-primary-700"
                >
                  <div className="block">
                    <div className="w-full text-lg font-semibold">
                      HeistRoom (DEV)
                    </div>
                  </div>
                  {platform === "hr-dev" && (
                    <Icon icon="mdi:tick" className="text-3xl" />
                  )}
                </label>
              </li>
            </ul>
            <footer className="my-5">
              <div
                className="btn btn-primary py-2 text-center"
                onClick={platformCheckHandler}
              >
                Choose
              </div>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}

export default ChooseProductModal;
