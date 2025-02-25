import React from "react";
import translateLang from "../config/locale";
import { Icon } from "@iconify/react";
function GameReportsComp({ data, isLoading, startDate, endDate }) {
  console.log(data);
  return (
    <div>
      <table className="user-table table-auto w-full border-collapse border mt-5 text-left">
        <thead>
          <tr className="text-center">
            <th>{translateLang("start_date")}</th>
            <th>{translateLang("end_date")}</th>
            <th>Game</th>
            <th>Total Spent</th>
            <th>Total Won</th>
            <th>Total Income</th>
            <th>{translateLang("holding")}</th>
          </tr>
        </thead>
        <tbody>
          {isLoading && (
            <tr>
              <td colSpan={8} align="center">
                <Icon icon="gg:spinner" className="animate-spin text-4xl" />
              </td>
            </tr>
          )}
          {!isLoading &&
            data.map((el, index) => {
              return (
                <tr className="text-center" key={index}>
                  <td>{startDate.toISOString()}</td>
                  <td>{endDate.toISOString()}</td>
                  <td>{el.gameName}</td>
                  <td>{el.totalSpent}</td>
                  <td>{el.totalWon}</td>
                  <td>{el.totalIncome}</td>
                  <td>{el.holding}</td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
}

export default GameReportsComp;
