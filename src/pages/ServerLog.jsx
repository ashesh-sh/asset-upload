import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import SearchBar from "../components/SearchBar";
import { getLogs } from "../store/server-logs/server-log-actions";
import ServerLogTable from "../components/ServerLogTable.jsx";

function ServerLogs() {
    const { logs, isLoading, totalLogs } = useSelector((state) => state.serverLog);
    const [searchText, setSearchText] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const searchHandler = (e) => {
        e.preventDefault();
        dispatch(getLogs(1,searchText));
    };
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getLogs(currentPage, searchText));
    }, [currentPage]);

    return (
        <div className="main flex flex-col gap-5 w-full overflow-auto">
            <SearchBar
                searchText={searchText}
                setSearchText={setSearchText}
                searchHandler={searchHandler}
                placeHolder="Error message, URL, User"
            />
            <ServerLogTable logs={logs} isLoading={isLoading} totalLogs={totalLogs} currentPage={currentPage} setCurrentPage={setCurrentPage} />
        </div>
    );
}

export default ServerLogs;
