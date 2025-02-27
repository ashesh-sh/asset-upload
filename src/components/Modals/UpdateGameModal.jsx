import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import translateLang from "../../config/locale";
import { useSelector, useDispatch } from "react-redux";
import JSONInput from "react-json-ide";
import locale from "react-json-ide/locale/en";
import {
  getGamesList,
  updateGames,
} from "../../store/games-list/games-list-action";
import { gameActions } from "../../store/games-list/games-list-slice";
import ToggleSwitch from "../../utils/ToggleSwitch";

function UpdateGame({ open, toggleModal, game }) {
  const dispatch = useDispatch();
  const { updateStatus, saveLoading } = useSelector((state) => state.gameList);

  const [body, setBody] = useState({
    _id: null,
    name: game.name || "",
    description: game.description || "",
    multiplierWeightsJSON: game?.multiplierWeightsJSON || "{}",
    developmentStatus: game.developmentStatus || "development",
    isHot: game.isHot || false,
    order: game.order,
    slug: game.slug || "",
  });
  useEffect(() => {
    if (game) {
      setBody({
        name: game.name,
        description: game.description,
        slug: game.slug,
        _id: game._id,
        multiplierWeightsJSON: game?.multiplierWeightsJSON || {},
        developmentStatus: game.developmentStatus,
        order: game.order,
        isHot: game.isHot,
        newGame: game.newGame,
      });
    }
  }, [game]);
  useEffect(() => {
    if (updateStatus) {
      dispatch(gameActions.updateSaveStatus(false));
      toggleModal("updateGame", false);
      dispatch(getGamesList());
    }
  }, [updateStatus]);
  const onChangeHandler = (e) => {
    setBody((body) => {
      return {
        ...body,
        [e.target.name]: e.target.value,
      };
    });
  };
  const updateGameHandler = (e) => {
    e.preventDefault();

    dispatch(
      updateGames(game._id, {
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
              <h1 className="text-lg font-bold">Update Game</h1>
              <Icon
                icon="mdi:close"
                className="text-3xl text-red-500 cursor-pointer hover:bg-red-500 hover:text-white hover:rounded-md p-1"
                onClick={() => toggleModal("updateGame", false)}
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
                    onChange={onChangeHandler}
                    value={body.name}
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3 disabled:text-gray-300 disabled:cursor-not-allowed"
                    disabled
                  />
                </div>
                <div className="input-group flex gap-2 items-center w-full">
                  <label htmlFor="slug" className="basis-1/3 font-bold">
                    Game Slug
                  </label>
                  <input
                    type="text"
                    id="slug"
                    name="slug"
                    onChange={onChangeHandler}
                    value={body.slug}
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3 disabled:text-gray-300 disabled:cursor-not-allowed"
                  />
                </div>
                <div className="input-group flex gap-2 items-center w-full">
                  <label htmlFor="slug" className="basis-1/3 font-bold">
                    Release Status
                  </label>
                  <select
                    name="developmentStatus"
                    id="developmentStatus"
                    value={body.developmentStatus}
                    onChange={onChangeHandler}
                  >
                    <option value="development">Development</option>
                    <option value="released">Released</option>
                  </select>
                </div>
                <div className="input-group flex gap-2 items-center w-full">
                  <label htmlFor="slug" className="basis-1/3 font-bold">
                    Game Order
                  </label>
                  <input
                    type="number"
                    id="order"
                    name="order"
                    onChange={onChangeHandler}
                    value={body.order}
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3 disabled:text-gray-300 disabled:cursor-not-allowed"
                  />
                </div>
                <div className="input-group flex gap-2 items-center w-full">
                  <label htmlFor="slug" className="basis-1/3 font-bold">
                    Hot Status
                  </label>
                  <ToggleSwitch
                    toggle={() =>
                      setBody((prev) => {
                        return {
                          ...prev,
                          isHot: !prev.isHot,
                        };
                      })
                    }
                    mode={body.isHot}
                    checkedIcon="noto:fire"
                    unCheckedIcon="mdi:fire-off"
                  />
                </div>
                <div className="input-group flex gap-2 items-center w-full">
                  <label htmlFor="slug" className="basis-1/3 font-bold">
                    New Status
                  </label>
                  <ToggleSwitch
                    changeBackground={true}
                    toggle={() =>
                      setBody((prev) => {
                        return {
                          ...prev,
                          newGame: !prev.newGame,
                        };
                      })
                    }
                    mode={body.newGame ?? false}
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
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3"
                  />
                </div>
                <div className="input-group flex gap-2">
                  <label htmlFor="w_json" className="basis-1/3 font-bold">
                    Weight JSON
                  </label>
                  <JSONInput
                    id="a_unique_id"
                    onChange={(val) => {
                      console.log(val);
                      if (!val.error)
                        onChangeHandler({
                          target: {
                            name: "multiplierWeightsJSON",
                            value: JSON.parse(val.json),
                          },
                        });
                    }}
                    placeholder={
                      body.multiplierWeightsJSON !== undefined &&
                      body.multiplierWeightsJSON
                    }
                    locale={locale}
                    waitAfterKeyPress={500}
                  />
                </div>
              </form>
            </div>
            <div className="card-footer flex gap-4 justify-end py-2">
              <button
                disabled={saveLoading}
                className="btn btn-primary flex items-center justify-center gap-2"
                onClick={updateGameHandler}
              >
                {saveLoading && (
                  <Icon icon="gg:spinner" className="text-xl animate-spin" />
                )}
                Update Game
              </button>
              <button
                type="submit"
                className="btn bg-gray-500 text-white "
                onClick={() => toggleModal("updateGame", false)}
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

export default UpdateGame;
