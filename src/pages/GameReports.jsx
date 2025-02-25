import ReportFilterBar from "../components/ReportFilterBar";
import ReportDetails from "../components/ReportDetails";
import translateLang from "../config/locale";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getGameReports } from "../store/reports/reports-actions";
import GameReportsComp from "../components/GameReportsComp";

function GameReports({ hideSearch }) {
  let currentDate = new Date();
  currentDate.setDate(currentDate.getDate() - 30);
  const [startDate, setStartDate] = useState(currentDate);
  const [endDate, setEndDate] = useState(new Date());
  const [searchText, setSearchText] = useState("");
  const dispatch = useDispatch();
  const changeDate = (time) => {
    const start = new Date();
    const end = new Date();
    if (time === "month") {
      start.setDate(1);
    }
    if (time === "yesterday") {
      start.setDate(start.getDate() - 1);
      end.setDate(end.getDate() - 1);
    }
    if (time === "week") {
      const dayOfWeek = start.getDay();
      const diff = start.getDate() - dayOfWeek;
      start.setDate(diff);
    }
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
    setStartDate(start);
    setEndDate(end);
    searchHandler(start, end);
  };
  const searchHandler = (sd = startDate, ed = endDate) => {
    dispatch(getGameReports({ startDate: sd, endDate: ed }));
  };
  const { gameReports, isLoading } = useSelector((state) => state.reports);
  useEffect(() => {
    dispatch(getGameReports({ startDate, endDate }));
  }, []);
  return (
    <div className="main flex flex-col gap-7 w-full overflow-auto">
      <div className="border-2 rounded-md shadow-md p-5">
        <h1 className="text-lg font-bold">{translateLang("reports")}</h1>
        <ReportFilterBar
          changeDate={changeDate}
          startDate={startDate}
          hideSearch={hideSearch}
          endDate={endDate}
          setEndDate={setEndDate}
          setStartDate={setStartDate}
          searchHandler={() => searchHandler(startDate, endDate)}
          setSearchText={setSearchText}
        />
      </div>
      <div className="border-2 rounded-md shadow-md p-5">
        <h1 className="text-md font-bold">
          {translateLang("reports_summary")}
        </h1>
        <GameReportsComp
          data={gameReports}
          startDate={startDate}
          endDate={endDate}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

export default GameReports;
