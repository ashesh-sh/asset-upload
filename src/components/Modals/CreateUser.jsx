import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import translateLang from "../../config/locale";
import { useSelector, useDispatch } from "react-redux";
import { createUser, getUsers } from "../../store/user/user-actions";
import { userActions } from "../../store/user/user-slice";
import { playerActions } from "../../store/player/player-slice";
import { createPlayer } from "../../store/player/player-actions";

function CreateUser({ open, toggleModal, isAdmin }) {
  const dispatch = useDispatch();
  const { isUpdated, saveLoading } = useSelector((state) => state.user);
  const { isPlayerUpdated, savePlayerLoading } = useSelector(
    (state) => state.player
  );
  const [body, setBody] = useState({
    username: "",
    password: "",
    confirm_password: "",
  });

  useEffect(() => {
    if (isAdmin && isUpdated) {
      toggleModal("createUser", false);
      dispatch(getUsers());
      dispatch(userActions.updateSingleUser(false));
    }
  }, [isAdmin, isUpdated]);
  useEffect(() => {
    if (!isAdmin && isPlayerUpdated) {
      toggleModal("createUser", false);
      dispatch(getUsers());
      dispatch(playerActions.updateSingleUser(false));
    }
  }, [isAdmin, isPlayerUpdated]);
  const onChangeHandler = (e) => {
    setBody((body) => {
      return {
        ...body,
        [e.target.name]: e.target.value,
      };
    });
  };
  const createUserHandler = (e) => {
    e.preventDefault();
    if (isAdmin) {
      dispatch(
        createUser({
          ...body,
        })
      );
    } else {
      dispatch(createPlayer(body));
    }
  };
  return (
    <>
      {open && (
        <div className="createUser-modal">
          <div className="overlay bg-black opacity-70 absolute inset-0 -z-1"></div>
          <div className="card bg-white px-5 shadow-md border-2 border-cyan-500 rounded-md absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col divide-y w-1/3 ">
            <div className="card-head flex justify-between py-2">
              <h1 className="text-lg font-bold">
                {translateLang("create_account")}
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
                    {translateLang("username")}
                  </label>
                  <input
                    type="text"
                    id="account"
                    name="username"
                    placeholder={translateLang("enter_username")}
                    onChange={onChangeHandler}
                    value={body.username}
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3"
                  />
                </div>
                <div className="input-group flex gap-2 w-full items-center">
                  <label htmlFor="password" className="basis-1/3 font-bold">
                    {translateLang("password")}
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    onChange={onChangeHandler}
                    value={body.password}
                    placeholder={translateLang("enter_password")}
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3"
                  />
                </div>
                <div className="input-group flex gap-2 items-center">
                  <label htmlFor="c-password" className="basis-1/3 font-bold">
                    {translateLang("confirm_password")}
                  </label>
                  <input
                    type="password"
                    id="c-password"
                    name="confirm_password"
                    onChange={onChangeHandler}
                    value={body.confirm_password}
                    placeholder={translateLang("confirm_password")}
                    className="px-2 py-1 justify-self-end border border-cyan-600 rounded-md basis-2/3"
                  />
                </div>
              </form>
            </div>
            <div className="card-footer flex gap-4 justify-end py-2">
              <button
                disabled={isAdmin ? saveLoading : savePlayerLoading}
                className="btn btn-primary flex items-center justify-center gap-2"
                onClick={createUserHandler}
              >
                {(isAdmin ? saveLoading : savePlayerLoading) && (
                  <Icon icon="gg:spinner" className="text-xl animate-spin" />
                )}
                {translateLang("create_account")}
              </button>
              <button
                type="submit"
                className="btn bg-gray-500 text-white "
                onClick={() => toggleModal("createUser", false)}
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

export default CreateUser;
