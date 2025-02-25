import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import translateLang from "../../config/locale";
import { useSelector, useDispatch } from "react-redux";

import {getGameVersion, updateGameVersion} from "../../store/game-version/game-version-action.js";
import {gameVersionAction} from "../../store/game-version/game-version-slice.js";

function UpdateVersionModal({ open, toggleModal, isAdmin, game }) {
  const dispatch = useDispatch();
  const { updateStatus, saveLoading } = useSelector((state) => state.gameVersion);
  const [body, setBody] = useState({
    androidGameVersion: game.androidGameVersion || "",
    iosGameVersion: game.iosGameVersion || "",
  });

  useEffect(() => {
    if (game) {
      setBody({
        androidGameVersion: game.androidGameVersion,
        iosGameVersion: game.iosGameVersion
      })
    }
  }, [game]);
  
  useEffect(() => {
    if(updateStatus){
      dispatch(gameVersionAction.updateSaveStatus(false));
      toggleModal(false);
      dispatch(getGameVersion());
    }
    },[updateStatus])
  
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
      updateGameVersion(body)
      );
  };

  return (
    <>
      {open && (
        <div className="createUser-modal">
          <div className="overlay bg-black opacity-70 absolute inset-0 -z-1"></div>
          <div className="card bg-white px-5 shadow-md border-2 border-cyan-500 rounded-md absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col divide-y w-1/3 ">
            <div className="card-head flex justify-between py-2">
              <h1 className="text-lg font-bold">
                Update Game Version
              </h1>
              <Icon
                icon="mdi:close"
                className="text-3xl text-red-500 cursor-pointer hover:bg-red-500 hover:text-white hover:rounded-md p-1"
                onClick={() => toggleModal("createUser", false)}
              />
            </div>
            <div className="card-body py-2">
              <form className="flex flex-col gap-4">
                <div className="input-group flex gap-2 items-center w-full">
                  <label htmlFor="account" className="basis-1/3 font-bold">
                    Game ID
                  </label>
                  <input
                    type="text"
                    id="id"
                    name="_id"
                    placeholder={translateLang("enter_username")}
                    onChange={onChangeHandler}
                    value={game._id}
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3 disabled:cursor-not-allowed disabled:text-gray-500" disabled
                  />
                </div>
                <div className="input-group flex gap-2 w-full items-center">
                  <label htmlFor="password" className="basis-1/3 font-bold">
                    Android Version
                  </label>
                  <input
                    type="text"
                    id="androidGameVersion"
                    name="androidGameVersion"
                    onChange={onChangeHandler}
                    value={body.androidGameVersion}
                    placeholder={translateLang("enter_password")}
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3"
                  />
                </div>
                <div className="input-group flex gap-2 items-center">
                  <label htmlFor="c-password" className="basis-1/3 font-bold">
                    iOs Version
                  </label>
                  <input
                    type="text"
                    id="c-password"
                    name="iosGameVersion"
                    onChange={onChangeHandler}
                    value={body.iosGameVersion}
                    placeholder={translateLang("confirm_password")}
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3"
                  />
                </div>
              </form>
            </div>
            <div className="card-footer flex gap-4 justify-end py-2">
              <button
                disabled={isAdmin ? saveLoading : updateStatus}
                className="btn btn-primary flex items-center justify-center gap-2"
                onClick={updateGameHandler}
              >
                {(isAdmin ? saveLoading : updateStatus) && (
                  <Icon icon="gg:spinner" className="text-xl animate-spin" />
                )}
                Update
              </button>
              <button
                type="submit"
                className="btn bg-gray-500 text-white "
                onClick={() => toggleModal(false)}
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

export default UpdateVersionModal;
