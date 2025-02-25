import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import translateLang from "../../config/locale";
import { useSelector, useDispatch } from "react-redux";

import JSONInput from "react-json-ide";
import locale from "react-json-ide/locale/en";
import {
  createGames,
  getGamesList,
} from "../../store/games-list/games-list-action";
import { gameActions } from "../../store/games-list/games-list-slice";

function CreateGame({ open, toggleModal }) {
  const dispatch = useDispatch();
  const { updateStatus, saveLoading } = useSelector((state) => state.gameList);
  useEffect(() => {
    if (updateStatus) {
      dispatch(gameActions.updateSaveStatus(false));
      toggleModal("createGame", false);
      dispatch(getGamesList());
    }
  }, [updateStatus]);
  const [body, setBody] = useState({
    name: "",
    description: "",
    slug: "",
  });

  const onChangeHandler = (e) => {
    setBody((body) => {
      return {
        ...body,
        [e.target.name]: e.target.value,
      };
    });
  };
  const createGameHandler = (e) => {
    e.preventDefault();

    dispatch(
      createGames({
        ...body,
      })
    );
  };
  return (
    <>
      {open && (
        <div className="createUser-modal">
          <div className="overlay bg-black opacity-70 absolute inset-0 -z-1"></div>
          <div className="card bg-white px-5 shadow-md border-2 border-cyan-500 rounded-md absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col divide-y w-2/4 ">
            <div className="card-head flex justify-between py-2">
              <h1 className="text-lg font-bold">Create Game</h1>
              <Icon
                icon="mdi:close"
                className="text-3xl text-red-500 cursor-pointer hover:bg-red-500 hover:text-white hover:rounded-md p-1"
                onClick={() => toggleModal("createGame", false)}
              />
            </div>
            <div className="card-body py-2">
              <form className="flex flex-col gap-4">
                <div className="input-group flex gap-2 items-center w-full">
                  <label htmlFor="game-name" className="basis-1/3 font-bold">
                    Game Name
                  </label>
                  <input
                    type="text"
                    id="game-name"
                    name="name"
                    placeholder="Game Name"
                    onChange={onChangeHandler}
                    value={body.name}
                    required
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3"
                  />
                </div>
                <div className="input-group flex gap-2 items-center w-full">
                  <label htmlFor="game-slug" className="basis-1/3 font-bold">
                    Game Slug
                  </label>
                  <input
                    type="text"
                    id="game-slug"
                    name="slug"
                    placeholder="Game Slug"
                    onChange={onChangeHandler}
                    value={body.slug}
                    required
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3"
                  />
                </div>
                <div className="input-group flex gap-2 w-full items-center">
                  <label htmlFor="description" className="basis-1/3 font-bold">
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    onChange={onChangeHandler}
                    value={body.description}
                    required
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3"
                  />
                </div>
              </form>
            </div>
            <div className="card-footer flex gap-4 justify-end py-2">
              <button
                disabled={saveLoading}
                className="btn btn-primary flex items-center justify-center gap-2"
                onClick={createGameHandler}
              >
                {saveLoading && (
                  <Icon icon="gg:spinner" className="text-xl animate-spin" />
                )}
                Create Game
              </button>
              <button
                type="submit"
                className="btn bg-gray-500 text-white "
                onClick={() => toggleModal("createGame", false)}
              >
                {translateLang("close")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CreateGame;
