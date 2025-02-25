import React, { useState } from "react";
import translateLang from "../config/locale";
import RechargeModal from "./Modals/RechargeModal";
import RedeemModel from "./Modals/RedeemModel";
import ResetPassModel from "./Modals/ResetPassModal";
import CreateUser from "./Modals/CreateUser";
import { useLocation } from "react-router-dom";
import TransactionPlayerModal from "./Modals/TransactionPlayerModal";
import TransactionModal from "./Modals/TransactionModal";
import ReportModal from "./Modals/ReportModal";
import GameRecordsModal from "./Modals/GameRecordsModal";
import HoldingModal from "./Modals/HoldingModal";
import { useSelector } from "react-redux";

function FilterBar({ selectedUser, searchText, setSearchText, searchHandler }) {
  const [modal, setModal] = useState({
    recharge: false,
    redeem: false,
    resetPassword: false,
    gameRecords: false,
    transactionRecord: false,
    reports: false,
    createAdmin: false,
    createUser: false,
    holding: false,
  });
  const { adminDetails } = useSelector((state) => state.admin);
  const location = useLocation();
  const toggleModalHandler = (key, value) => {
    if (!selectedUser && key !== "createAdmin" && key !== "createUser") return;
    setModal((body) => {
      return {
        ...body,
        [key]: value,
      };
    });
  };
  return (
    <>
      {" "}
      <div className="pb-3 h-fit bg-white sticky top-0">
        <div className="border-2 rounded-md shadow-md p-5 ">
          {/* <h1>FilterBar</h1> */}
          <div className="flex justify-between items-center">
            <form onSubmit={searchHandler}>
              <div className="search flex items-center gap-2">
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder={translateLang("account_or_nickname")}
                  className="border-2 rounded px-2 py-1"
                />
                <button type="submit" className="btn btn-primary">
                  {translateLang("search")}
                </button>
              </div>
            </form>
            <div
              className="btn btn-primary"
              onClick={() => toggleModalHandler("createUser", true)}
            >
              {translateLang("create_account")}
            </div>
          </div>
          <table className="table-auto w-full border-collapse border mt-5 text-left">
            <thead>
              <tr className="text-center">
                <th>{translateLang("account_or_nickname")}</th>
                <th>{translateLang("balance")}</th>
                <th>{translateLang("last_login")}</th>
                <th>{translateLang("account_type")}</th>
                <th>{translateLang("status")}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-center">
                <td>{selectedUser?.username}</td>
                <td>{selectedUser?.balance}</td>
                <td>{selectedUser?.lastLogin}</td>
                <td>{selectedUser?.accountType}</td>
                <td>
                  <div className="btn btn-primary text-center w-fit px-4 mx-auto">
                    {translateLang("account")}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="actions flex w-full justify-around border py-2">
            <div
              className="btn btn-secondary w-fit px-4"
              onClick={() => toggleModalHandler("recharge", true)}
            >
              {translateLang("recharge")}
            </div>
            <div
              className="btn btn-tertiary w-fit px-4"
              onClick={() => toggleModalHandler("redeem", true)}
            >
              {translateLang("redeem")}
            </div>
            <div
              className="btn btn-primary w-fit px-4"
              onClick={() => toggleModalHandler("resetPassword", true)}
            >
              {translateLang("reset_password")}
            </div>
            {(adminDetails?.account_type == "STORE" ||
              adminDetails?.accountType == "CASHIER") && (
              <div
                className="btn btn-primary w-fit px-4"
                onClick={() => toggleModalHandler("gameRecords", true)}
              >
                {translateLang("game_record")}
              </div>
            )}
            {(adminDetails?.account_type == "ADMIN" ||
              adminDetails?.accountType == "MASTER") && (
              <div
                className="btn btn-primary w-fit px-4"
                onClick={() => toggleModalHandler("holding", true)}
              >
                {translateLang("holding")}
              </div>
            )}
            <div
              className="btn btn-primary w-fit px-4"
              onClick={() => toggleModalHandler("transactionRecord", true)}
            >
              {translateLang("transaction")}
            </div>
            <div
              className="btn btn-primary w-fit px-4"
              onClick={() => toggleModalHandler("reports", true)}
            >
              {translateLang("reports")}
            </div>
          </div>
        </div>
      </div>
      <CreateUser
        open={modal.createUser}
        toggleModal={toggleModalHandler}
        isAdmin={!location.pathname.startsWith("/player")}
      />
      <RechargeModal
        open={modal.recharge}
        toggleModal={toggleModalHandler}
        isAdmin={!location.pathname.startsWith("/player")}
      />
      <RedeemModel
        open={modal.redeem}
        toggleModal={toggleModalHandler}
        isAdmin={!location.pathname.startsWith("/player")}
      />
      <ResetPassModel
        open={modal.resetPassword}
        toggleModal={toggleModalHandler}
        isAdmin={!location.pathname.startsWith("/player")}
      />
      {!location.pathname.startsWith("/player") ? (
        <TransactionPlayerModal
          open={modal.transactionRecord}
          toggleModal={toggleModalHandler}
        />
      ) : (
        <TransactionModal
          open={modal.transactionRecord}
          toggleModal={toggleModalHandler}
        />
      )}
      <ReportModal open={modal.reports} toggleModal={toggleModalHandler} />
      <HoldingModal open={modal.holding} toggleModal={toggleModalHandler} />
      <GameRecordsModal
        open={modal.gameRecords}
        toggleModal={toggleModalHandler}
      />
    </>
  );
}

export default FilterBar;
