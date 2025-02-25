import React, { Fragment, useState, useEffect } from "react";
import ReportModal from "./Modals/ReportModal";
import { useDispatch, useSelector } from "react-redux";
import Pagination from "rc-pagination";

import "rc-pagination/assets/index.css";
import {Icon} from "@iconify/react";
import dayjs from "dayjs";

function ServerLogTable({
                       logs,
                       isLoading,
                       totalLogs,
                       currentPage,
                       setCurrentPage,
                   }) {
    const dispatch = useDispatch();

    useEffect(() => {});
    return (
        <>
            <div className="border-2 rounded-md shadow-md p-5">
                <table className="user-table table-auto w-full border-collapse border mt-5 text-left">
                    <thead>
                    <tr className="text-center">
                        <th>API Path</th>
                        <th>Message</th>
                        <th>User</th>
                        <th>Code</th>
                        <th>Created At</th>
                    </tr>
                    </thead>

                    <tbody>
                    {isLoading && (
                        <td colSpan={8} align="center">
                            <Icon icon="gg:spinner" className="animate-spin text-4xl" />
                        </td>
                    )}
                    {!isLoading &&
                        logs.map((el, index) => {
                            const localTime = dayjs
                                .utc(el.createdAt)
                                .local();
                            const formattedTime = localTime.format("YYYY-MM-DD HH:mm:ss");
                            return (
                                <tr className="text-center" key={index}>
                                    <td>{el.path}</td>
                                    <td>{el.response.message}</td>
                                    <td>{el.userContext?.username}</td>
                                    <td>{el.response?.statusCode}</td>
                                    <td>{formattedTime}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                <Pagination
                    total={totalLogs}
                    pageSize={20}
                    current={currentPage}
                    onChange={(page) => setCurrentPage(page)}
                    locale="en"
                    className="pagination my-5"
                />
            </div>
        </>
    );
}

export default ServerLogTable;
