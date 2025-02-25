import React from "react";
import translateLang from "../config/locale";
import Pagination from "rc-pagination";
import { useSelector } from "react-redux";
import { Icon } from "@iconify/react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
dayjs.extend(utc);
dayjs.extend(timezone);

function TransactionDetails({ currentPage, setCurrentPage }) {
  const { transactions, totalTransactions, isLoading } = useSelector(
    (state) => state.transaction
  );
  return (
    <>
      <div className="t-table h-fit overflow-y-auto my-2">
        <table className="user-table table-auto w-full border-collapse border text-left">
          <thead>
            <tr className="text-center">
              <th>{translateLang("account")}</th>
              <th>{translateLang("before")}</th>
              <th>{translateLang("recharged")}</th>
              <th>{translateLang("redeemed")}</th>
              <th>{translateLang("after")}</th>
              <th>{translateLang("cashier")}</th>
              <th>{translateLang("date")}</th>
              <th>{translateLang("remark")}</th>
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
            {!isLoading && transactions.length < 1 ? (
              <tr>
                <td colSpan={8} align="center">
                  {translateLang("no_record_found")}
                </td>
              </tr>
            ) : (
              !isLoading &&
              transactions.map((transaction, index) => {
                const localTime = dayjs.utc(transaction.createdAt).local();
                const formattedTime = localTime.format("YYYY-MM-DD / HH:mm:ss");
                const recharged =
                  transaction.transactionType === "recharge"
                    ? transaction.transactionAmount
                    : 0;
                const redeemed =
                  transaction.transactionType === "redeem"
                    ? transaction.transactionAmount
                    : 0;
                let cashier = "",
                  account = "";
                if (transaction.player) {
                  cashier = transaction.admin.username;
                  account = transaction.player.username;
                } else {
                  cashier = transaction.cashier.username;
                  account = transaction.account.username;
                }
                return (
                  <tr className="text-center" key={index}>
                    <td>{account}</td>
                    <td>{transaction.balanceBefore.toFixed(2)}</td>
                    <td>{recharged.toFixed(2)}</td>
                    <td>{redeemed.toFixed(2)}</td>
                    <td>{transaction.balanceAfter.toFixed(2)}</td>
                    <td>{cashier}</td>
                    <td>{formattedTime}</td>
                    <td>
                      {transaction.remark?.length > 0
                        ? transaction.remark
                        : "-"}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        total={totalTransactions}
        pageSize={20}
        current={currentPage}
        onChange={(page) => setCurrentPage(page)}
        locale="en"
        className="pagination my-5"
      />
    </>
  );
}

export default TransactionDetails;
