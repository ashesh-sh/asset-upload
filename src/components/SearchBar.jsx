import React, { useState } from "react";
import translateLang from "../config/locale";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import CreateGame from "./Modals/CreateGameModal";

function SearchBar({ selectedUser, searchText, setSearchText, searchHandler, placeHolder }) {
  const [modal, setModal] = useState({
    createAdmin: false,
    createUser: false,
    createGame: false,
  });
  const { adminDetails } = useSelector((state) => state.admin);
  const location = useLocation();
  const hideCreate = location.pathname === "/server-logs";
  placeHolder = placeHolder || "Game ID or Name";
  const toggleModalHandler = (key, value) => {
    // if (!selectedUser && key !== "createAdmin" && key !== "createUser") return;
    setModal((body) => {
      return {
        ...body,
        [key]: value,
      };
    });
  };
  return (
    <>
      {' '}
      <div className="pb-3 h-fit ">
        <div className="border-2 rounded-md shadow-md p-5 ">
          {/* <h1>SearchBar</h1> */}
          <div className="flex justify-between items-center">
            <form onSubmit={searchHandler}>
              <div className="search flex items-center gap-2">
                <input
                  type="text"
                  value={searchText}
                  onChange={e => setSearchText(e.target.value)}
                  placeholder={placeHolder}
                  className="border-2 rounded px-2 py-1 dark:text-white"
                />
                <button type="submit" className="btn bg-primary-600 text-white">
                  {translateLang('search')}
                </button>
              </div>
            </form>
            <div
              className={`btn bg-primary-600 text-white ${hideCreate ? 'hidden' : ''}`}
              onClick={() => toggleModalHandler('createGame', true)}
            >
              Create Game
            </div>
          </div>
        </div>
      </div>
      <CreateGame open={modal.createGame} toggleModal={toggleModalHandler} />
    </>
  );
}

export default SearchBar;
