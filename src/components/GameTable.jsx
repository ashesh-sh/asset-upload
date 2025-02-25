import React from "react";
import translateLang from "../config/locale";
import { useSelector } from "react-redux";
import { Icon } from "@iconify/react";
import UpdateGame from "./Modals/UpdateGameModal";
import { useState } from "react";
import { toast } from "react-toastify";

function GameTable() {
  const { gameList, isLoading, isHot } = useSelector((state) => state.gameList);
  const [modal, setModal] = useState({
    updateGame: false,
    disableGame: false,
  });

  const [selectedGame, setSelectedGame] = useState({});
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
      <UpdateGame
        open={modal.updateGame}
        game={selectedGame}
        toggleModal={toggleModalHandler}
      />
      <div className="main flex flex-col gap-7 w-full">
        <div className="border-2 rounded-md shadow-md p-5">
          <div className="t-table h-fit my-2">
            <table className="user-table table-auto w-full border-collapse border text-left dark:text-white">
              <thead>
                <tr className="text-center">
                  <th>#</th>
                  <th>Game Name</th>
                  <th>Description</th>
                  <th>Slug</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {isLoading && (
                  <tr>
                    <td colSpan={8} align="center">
                      <Icon
                        icon="gg:spinner"
                        className="animate-spin text-4xl"
                      />
                    </td>
                  </tr>
                )}
                {!isLoading && gameList.length < 1 ? (
                  <tr>
                    <td colSpan={8} align="center">
                      {translateLang("no_record_found")}
                    </td>
                  </tr>
                ) : (
                  !isLoading &&
                  gameList.map((game, index) => {
                    return (
                      <tr className="text-center" key={index}>
                        <td>{index + 1}</td>
                        <td>
                          <div className="flex gap-2 items-center justify-center">
                            {game.name}
                            {isHot && (
                              <span className="flex items-center text-white font-bold rounded bg-danger-500 text-xs p-1">
                                <Icon icon="mdi:hot" />
                                HOT
                              </span>
                            )}

                            <Icon
                              icon="mingcute:copy-fill"
                              className="ml-2 text-2xl text-primary-500 cursor-pointer"
                              onClick={() => {
                                navigator.clipboard
                                  .writeText(game._id)
                                  .then(() => {
                                    toast.success(`${game.name} ID copied`);
                                  });
                              }}
                            />
                          </div>
                        </td>
                        <td>{game.description}</td>
                        <td>{game.slug}</td>
                        <td>{game.status ? "ACTIVE" : "INACTIVE"}</td>
                        <td>
                          <div className="flex items-center gap-2 justify-center">
                            <button
                              onClick={() => {
                                setSelectedGame(game);
                                toggleModalHandler("updateGame", true);
                              }}
                              className="btn bg-primary-600 text-white"
                            >
                              Update
                            </button>

                            <button className="btn bg-danger-500 text-white">
                              Disable
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default GameTable;
