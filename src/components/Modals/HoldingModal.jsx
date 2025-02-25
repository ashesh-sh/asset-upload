import React, { useState } from "react";
import { Icon } from "@iconify/react";
import translateLang from "../../config/locale";

import { useDispatch, useSelector } from "react-redux";
import { updateHolding } from "../../store/user/user-actions";
import { useEffect } from "react";
import { userActions } from "../../store/user/user-slice";

function HoldingModal({ open, toggleModal }) {
  const [holding, setHolding] = useState(50);
  const { adminDetails } = useSelector((state) => state.admin);
  const { saveLoading, selectedUser, isUpdated } = useSelector(
    (state) => state.user
  );
  const dispatch = useDispatch();
  const holdingUpdateHandler = () => {
    dispatch(
      updateHolding({
        holding: parseFloat(holding),
        user_id: selectedUser.id,
      })
    );
  };
  useEffect(() => {
    if (isUpdated) {
      toggleModal("holding", false);
      dispatch(userActions.updateSingleUser(false));
    }
  }, [isUpdated, dispatch]);
  return (
    <>
      {open && (
        <div className="report-modal">
          <div className="overlay bg-black opacity-70 absolute inset-0 -z-1"></div>
          <div className="card bg-white px-5 shadow-md border-2 border-cyan-500 rounded-md absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-1/3 flex flex-col divide-y">
            <div className="card-head flex justify-between py-2">
              <h1 className="text-lg font-bold">{translateLang("holding")}</h1>
              <Icon
                icon="mdi:close"
                className="text-3xl text-red-500 cursor-pointer hover:bg-red-500 hover:text-white hover:rounded-md p-1"
                onClick={() => toggleModal("holding", false)}
              />
            </div>
            <div className="card-body py-2">
              <input
                id="steps-range"
                type="range"
                min={adminDetails.Settings?.minHolding ?? 1}
                max={adminDetails.Settings?.holding ?? 71}
                value={holding}
                onChange={(e) => setHolding(e.target.value)}
                step={5}
                className="mt-5 w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-400"
              />
              <span className="inline-flex font-bold text-xl m-3 justify-center w-full">
                {holding}%
              </span>
            </div>
            <div className="card-footer flex justify-end py-2 gap-2">
              <button
                className="btn btn-primary flex gap-1 items-center justify-center"
                onClick={holdingUpdateHandler}
              >
                {saveLoading && (
                  <Icon icon="gg:spinner" className="text-xl animate-spin" />
                )}
                {translateLang("update")}
              </button>
              <button
                className="btn btn-tertiary"
                onClick={() => toggleModal("holding", false)}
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

export default HoldingModal;
