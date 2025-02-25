import React, { useEffect, useState } from "react";
import ReportFilterBar from "../components/ReportFilterBar";
import translateLang from "../config/locale";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { useDispatch, useSelector } from "react-redux";

import { getGameRecords } from "../store/game-records/game-records-actions";
import GameRecordDetails from "../components/GameRecordDetails";

dayjs.extend(utc);
dayjs.extend(timezone);

function GameRecords() {
  const { selectedPlayer } = useSelector((state) => state.player);
  console.log(selectedPlayer);
  const [currentPage, setCurrentPage] = useState(1);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      getGameRecords({
        currentPage,
        id: selectedPlayer.id,
      })
    );
  }, [currentPage]);
  return (
    <div className="main flex flex-col gap-7 w-full">
      <div className="border-2 h-full rounded-md shadow-md p-5">
        <h1 className="text-md font-black">Game Records</h1>
        <GameRecordDetails
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
}

export default GameRecords;
