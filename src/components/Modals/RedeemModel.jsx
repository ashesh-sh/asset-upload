import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import translateLang from "../../config/locale";
import { useSelector, useDispatch } from "react-redux";
import {
  getUserById,
  getUsers,
  redeemUser,
} from "../../store/user/user-actions";
import { userActions } from "../../store/user/user-slice";
import {
  getPlayerById,
  getPlayers,
  redeemPlayer,
} from "../../store/player/player-actions";
import { playerActions } from "../../store/player/player-slice";

function RedeemModel({ open, toggleModal, isAdmin }) {
  const dispatch = useDispatch();
  const { selectedUser, isUpdated, saveLoading } = useSelector(
    (state) => state.user
  );
  const { selectedPlayer, isPlayerUpdated, savePlayerLoading } = useSelector(
    (state) => state.player
  );
  const { adminDetails } = useSelector((state) => state.admin);
  const [body, setBody] = useState({
    balance: 0,
    remark: "",
  });
  useEffect(() => {
    if (isAdmin && isUpdated) {
      toggleModal("redeem", false);
      dispatch(getUsers());
      dispatch(getUserById(selectedUser));
      dispatch(userActions.updateSingleUser(false));
    }
  }, [isAdmin, isUpdated]);
  useEffect(() => {
    if (isPlayerUpdated) {
      toggleModal("redeem", false);
      dispatch(getPlayers());
      dispatch(getPlayerById(selectedUser));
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
  const redeemHandler = (e) => {
    e.preventDefault();
    if (isAdmin) {
      dispatch(
        redeemUser({
          ...body,
          user_id: selectedUser.id,
          balance: parseFloat(body.balance),
        })
      );
    } else {
      dispatch(
        redeemPlayer({
          ...body,
          user_id: selectedPlayer.id,
          balance: parseFloat(body.balance),
        })
      );
    }
  };
  return (
    <>
      {open && (
        <div className="redeem-modal">
          <div className="overlay bg-black opacity-70 absolute inset-0 -z-1"></div>
          <div className="card bg-white px-5 shadow-md border-2 border-cyan-500 rounded-md absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col divide-y w-2/4 ">
            <div className="card-head flex justify-between py-2">
              <h1 className="text-lg font-bold">{translateLang("redeem")}</h1>
              <Icon
                icon="mdi:close"
                className="text-3xl text-red-500 cursor-pointer hover:bg-red-500 hover:text-white hover:rounded-md p-1"
                onClick={() => toggleModal("redeem", false)}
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
                <div className="input-group flex gap-2 w-full items-center">
                  <label
                    htmlFor="playerBalance"
                    className="basis-1/3 font-bold"
                  >
                    {translateLang("player_balance")}
                  </label>
                  <input
                    type="text"
                    id="playerBalance"
                    disabled
                    placeholder={
                      isAdmin ? selectedUser?.balance : selectedPlayer?.balance
                    }
                    className="px-2 py-1 justify-self-end cursor-not-allowed disabled:opacity-75 border-2 rounded-md basis-2/3"
                  />
                </div>
                <div className="input-group flex gap-2 items-center">
                  <label
                    htmlFor="availableBalance"
                    className="basis-1/3 font-bold"
                  >
                    {translateLang("available_balance")}
                  </label>
                  <input
                    type="text"
                    id="availableBalance"
                    disabled
                    placeholder={adminDetails.balance}
                    className="px-2 py-1 justify-self-end cursor-not-allowed disabled:opacity-75 border-2 rounded-md basis-2/3"
                  />
                </div>
                <div className="input-group flex gap-2 items-center">
                  <label
                    htmlFor="rechargeAmount"
                    className="basis-1/3 font-bold text-red-500"
                  >
                    {translateLang("redeem_amount")}
                  </label>
                  <input
                    type="number"
                    name="balance"
                    onChange={onChangeHandler}
                    id="rechargeAmount"
                    className="px-2 py-1 justify-self-end  disabled:opacity-75 border-2 rounded-md basis-2/3"
                  />
                </div>
              </form>
            </div>
            <div className="card-footer flex gap-4 justify-end py-2">
              <button
                disabled={isAdmin ? saveLoading : savePlayerLoading}
                className="btn btn-tertiary flex items-center justify-center gap-1"
                onClick={redeemHandler}
              >
                {(isAdmin ? saveLoading : savePlayerLoading) && (
                  <Icon icon="gg:spinner" className="text-xl animate-spin" />
                )}
                {translateLang("redeem")}
              </button>
              <button
                className="btn bg-gray-500 text-white"
                onClick={() => toggleModal("redeem", false)}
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

export default RedeemModel;
