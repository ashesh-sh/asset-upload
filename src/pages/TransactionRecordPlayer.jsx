import React, { useEffect, useState } from "react";
import ReportFilterBar from "../components/ReportFilterBar";
import translateLang from "../config/locale";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { getTransactions } from "../store/transaction/transaction-actions";
import { useDispatch, useSelector } from "react-redux";
import TransactionDetails from "../components/TransactionDetails";

dayjs.extend(utc);
dayjs.extend(timezone);

function TransactionRecord({ hideSearch }) {
  let currentDate = new Date();
  currentDate.setDate(currentDate.getDate() - 30);
  const [startDate, setStartDate] = useState(currentDate);
  const { selectedPlayer } = useSelector((state) => state.player);
  const [endDate, setEndDate] = useState(new Date());
  const [currentPage, setCurrentPage] = useState(1);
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
    dispatch(
      getTransactions({
        currentPage,
        startDate: sd,
        endDate: ed,
        searchValue: selectedPlayer ? selectedPlayer._id : searchText,
        isAdmin: false,
      })
    );
  };
  useEffect(() => {
    dispatch(
      getTransactions({
        currentPage,
        startDate,
        endDate,
        searchValue: selectedPlayer ? selectedPlayer._id : searchText,
        isAdmin: false,
      })
    );
  }, [currentPage, selectedPlayer]);
  return (
    <div className="main flex flex-col gap-7 w-full">
      <div className="border-2 h-full rounded-md shadow-md p-5">
        <h1 className="text-md font-black">
          {translateLang("transaction_records")}
        </h1>
        <ReportFilterBar
          startDate={startDate}
          hideSearch={hideSearch}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
          searchHandler={() => searchHandler(startDate, endDate)}
          searchText={searchText}
          setSearchText={setSearchText}
          changeDate={changeDate}
        />
        <TransactionDetails
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
}

export default TransactionRecord;
