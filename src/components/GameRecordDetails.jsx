import React from "react";
import translateLang from "../config/locale";
import Pagination from "rc-pagination";
import { useSelector } from "react-redux";
function GameRecordDetails({ currentPage, setCurrentPage }) {
  const { gameRecords, totalGameRecords } = useSelector(
    (state) => state.gameRecords
  );
  return (
    <>
      <div className="t-table h-[59svh] overflow-y-auto my-2">
        <table className="user-table table-auto w-full border-collapse border text-left">
          <thead>
            <tr className="text-center">
              <th>{translateLang("account")}</th>
              <th>{translateLang("game_title")}</th>
              <th>{translateLang("balance_before_game")}</th>
              <th>{translateLang("total_played")}</th>
              <th>{translateLang("total_win")}</th>
              <th>{translateLang("balance_now")}</th>
              <th>{translateLang("manager")}</th>
              <th>{translateLang("date")}</th>
            </tr>
          </thead>
          <tbody>
            {gameRecords.length < 1 ? (
              <tr>
                <td colSpan={8} align="center">
                  {translateLang("no_record_found")}
                </td>
              </tr>
            ) : (
              gameRecords.map((gameRecords, index) => {
                return (
                  <tr className="text-center" key={index}>
                    <td>{gameRecords.account}</td>
                    <td>{gameRecords.gameTitle}</td>
                    <td>{gameRecords.balanceBefore}</td>
                    <td>{gameRecords.spentAmount}</td>
                    <td>{gameRecords.wonAmount}</td>
                    <td>{gameRecords.balanceNow}</td>
                    <td>{gameRecords.manager}</td>
                    <td>{gameRecords.date}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        total={totalGameRecords}
        pageSize={20}
        current={currentPage}
        onChange={(page) => setCurrentPage(page)}
        locale="en"
        className="pagination my-5"
      />
    </>
  );
}

export default GameRecordDetails;
