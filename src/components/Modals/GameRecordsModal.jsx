import React, { useState } from "react";
import { Icon } from "@iconify/react";
import translateLang from "../../config/locale";
import TransactionRecordPlayer from "../../pages/TransactionRecordPlayer";
import GameRecords from "../../pages/GameRecords";

function GameRecordsModal(props) {
  const { open, toggleModal } = props;
  return (
    <>
      {open && (
        <div className="report-modal">
          <div className="overlay bg-black opacity-70 absolute inset-0 -z-1"></div>
          <div className="card bg-white px-5 shadow-md border-2 border-cyan-500 rounded-md absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-3/4 flex flex-col divide-y">
            <div className="card-head flex justify-between py-2">
              <h1 className="text-lg font-bold">
                {translateLang("game_record")}
              </h1>
              <Icon
                icon="mdi:close"
                className="text-3xl text-red-500 cursor-pointer hover:bg-red-500 hover:text-white hover:rounded-md p-1"
                onClick={() => toggleModal("gameRecords", false)}
              />
            </div>
            <div className="card-body py-2">
              <GameRecords />
            </div>
            <div className="card-footer flex justify-end py-2">
              <button
                className="btn btn-tertiary"
                onClick={() => toggleModal("gameRecords", false)}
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

export default GameRecordsModal;
