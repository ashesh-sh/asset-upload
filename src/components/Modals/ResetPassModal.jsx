import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import translateLang from "../../config/locale";
import { useSelector, useDispatch } from "react-redux";
import { userActions } from "../../store/user/user-slice";
import { resetPassword } from "../../store/user/user-actions";
import { resetPlayerPassword } from "../../store/player/player-actions";

function ResetPassModal({ open, toggleModal, isAdmin }) {
  const dispatch = useDispatch();
  const { selectedUser, isUpdated, saveLoading } = useSelector(
    (state) => state.user
  );
  const { selectedPlayer, isPlayerUpdated, savePlayerLoading } = useSelector(
    (state) => state.player
  );
  const [body, setBody] = useState({
    password: "",
    confirmPassword: "",
  });
  useEffect(() => {
    if (isAdmin && isUpdated) {
      toggleModal("resetPassword", false);
      dispatch(userActions.updateSingleUser(false));
    }
  }, [isUpdated, isAdmin]);
  useEffect(() => {
    if (!isAdmin && isPlayerUpdated) {
      toggleModal("resetPassword", false);
      dispatch(userActions.updateSingleUser(false));
    }
  }, [isPlayerUpdated, isAdmin]);
  const onChangeHandler = (e) => {
    setBody((body) => {
      return {
        ...body,
        [e.target.name]: e.target.value,
      };
    });
  };
  const resetPasswordHandler = (e) => {
    e.preventDefault();
    if (isAdmin) {
      dispatch(
        resetPassword({
          ...body,
          user_id: selectedUser.id,
        })
      );
    } else {
      dispatch(
        resetPlayerPassword({
          new_password: body.password,
          confirm_new_password: body.confirmPassword,
          player_id: selectedPlayer.id,
        })
      );
    }
  };
  return (
    <>
      {open && (
        <div className="resetPassword-modal">
          <div className="overlay bg-black opacity-70 absolute inset-0 -z-1"></div>
          <div className="card bg-white px-5 shadow-md border-2 border-cyan-500 rounded-md absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col divide-y w-2/4 ">
            <div className="card-head flex justify-between py-2">
              <h1 className="text-lg font-bold">
                {translateLang("reset_password")}
              </h1>
              <Icon
                icon="mdi:close"
                className="text-3xl text-red-500 cursor-pointer hover:bg-red-500 hover:text-white hover:rounded-md p-1"
                onClick={() => toggleModal("resetPassword", false)}
              />
            </div>
            <div className="card-body py-2">
              <form className="flex flex-col gap-4">
                <div className="input-group flex gap-2 items-center w-full">
                  <label htmlFor="account" className="basis-1/3 font-bold">
                    {translateLang("account")}
                  </label>
                  <input
                    type="text"
                    id="account"
                    placeholder={
                      isAdmin
                        ? selectedUser?.username
                        : selectedPlayer?.username
                    }
                    className="px-2 py-1 justify-self-end cursor-not-allowed disabled:opacity-75 border-2 rounded-md basis-2/3"
                    disabled
                  />
                </div>

                <div className="input-group flex gap-2 items-center">
                  <label htmlFor="password" className="basis-1/3 font-bold ">
                    {translateLang("new_password")}
                  </label>
                  <input
                    type="password"
                    name="password"
                    onChange={onChangeHandler}
                    id="password"
                    className="px-2 py-1 justify-self-end  disabled:opacity-75 border-2 rounded-md basis-2/3"
                  />
                </div>
                <div className="input-group flex gap-2 items-center">
                  <label htmlFor="c-pass" className="basis-1/3 font-bold">
                    {translateLang("confirm_password")}
                  </label>
                  <input
                    type="password"
                    id="c-pass"
                    name="confirmPassword"
                    onChange={onChangeHandler}
                    className="px-2 py-1 justify-self-end  disabled:opacity-75 border-2 rounded-md basis-2/3"
                  />
                </div>
              </form>
            </div>
            <div className="card-footer flex gap-4 justify-end py-2">
              <button
                disabled={isAdmin ? saveLoading : savePlayerLoading}
                className="btn btn-primary flex items-center justify-center gap-2"
                onClick={resetPasswordHandler}
              >
                {(isAdmin ? saveLoading : savePlayerLoading) && (
                  <Icon icon="gg:spinner" className="text-xl animate-spin" />
                )}
                {translateLang("reset_password")}
              </button>
              <button
                className="btn bg-gray-500 text-white"
                onClick={() => toggleModal("resetPassword", false)}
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

export default ResetPassModal;
