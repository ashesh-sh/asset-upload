import { Fragment, useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import ReportModal from "./Modals/ReportModal";
import translateLang from "../config/locale";
import { useDispatch, useSelector } from "react-redux";
import { getCreatedAdmin } from "../store/user/user-actions";
import Pagination from "rc-pagination";

import "rc-pagination/assets/index.css";
import { userActions } from "../store/user/user-slice";

function UserTable({
  users,
  isLoading,
  totalUsers,
  currentPage,
  setCurrentPage,
  userSelectHandler,
}) {
  const dispatch = useDispatch();
  const getNestedUsersHandler = (id, active) => {
    if (!nestedUsers[id]) {
      dispatch(getCreatedAdmin(id));
    } else {
      dispatch(userActions.toggleNestedUsers({ id: id, isActive: active }));
    }
  };
  const renderNestedItems = (id, gap) => {
    return nestedUsers[id]?.users.map((user) => {
      return (
        <>
          <tr className="text-center" key={user.id}>
            <td>
              <div
                className="btn btn-secondary w-fit px-4 mx-auto"
                onClick={() => toggleReportsModalHandler(true, user)}
              >
                {translateLang("reports")}
              </div>
            </td>
            <td>
              <div
                className={`flex items-center gap-1`}
                style={{ marginLeft: `${gap}rem` }}
              >
                <span>
                  {user.adminCount > 0 && (
                    <>
                      {nestedUsers[user.id]?.isLoading && (
                        <Icon
                          icon="gg:spinner"
                          className="text-xl animate-spin"
                        />
                      )}
                      {!nestedUsers[user.id]?.isLoading &&
                        !nestedUsers[user.id]?.isActive && (
                          <Icon
                            icon="mdi:plus-circle"
                            onClick={() => getNestedUsersHandler(user.id, true)}
                            className="text-cyan-600 text-xl cursor-pointer"
                          />
                        )}
                      {nestedUsers[user.id]?.isActive && (
                        <Icon
                          icon="mdi:minus-circle"
                          className="text-cyan-600 text-xl cursor-pointer"
                          onClick={() => getNestedUsersHandler(user.id, false)}
                        />
                      )}
                    </>
                  )}
                </span>
                {user.username}
              </div>
            </td>
            <td>{user.balance}</td>
            <td>{user.account_type}</td>
            <td>{user.lastLogin}</td>
            <td>{user.manager}</td>
            <td>{user.status}</td>
          </tr>
          {nestedUsers[user.id]?.isActive &&
            renderNestedItems(user.id, gap + 1)}
        </>
      );
    });
  };
  const [reportModal, setReportModalOpen] = useState(false);
  const { nestedUsers } = useSelector((state) => state.user);
  const toggleReportsModalHandler = (open, user) => {
    if (open) {
      dispatch(userActions.updateSelectedUser(user));
    } else {
      dispatch(userActions.updateSelectedUser(null));
    }
    setReportModalOpen(open);
  };
  useEffect(() => {});
  return (
    <>
      <ReportModal
        open={reportModal}
        toggleModal={() => toggleReportsModalHandler(false)}
      />
      <div className="border-2 rounded-md shadow-md p-5">
        <table className="user-table table-auto w-full border-collapse border mt-5 text-left">
          <thead>
            <tr className="text-center">
              <th>#</th>
              <th>{translateLang("account")}</th>
              <th>{translateLang("balance")}</th>
              <th>{translateLang("account_type")}</th>
              <th>{translateLang("last_login")}</th>
              <th>{translateLang("manager")}</th>
              <th>{translateLang("status")}</th>
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <td colSpan={8} align="center">
                <Icon
                  icon="gg:spinner"
                  className="animate-spin w-100 text-4xl"
                />
              </td>
            )}
            {!isLoading &&
              users.map((user) => {
                return (
                  <Fragment key={user.id}>
                    <tr className="text-center">
                      <td>
                        <div
                          className="btn btn-primary w-fit px-4 mx-auto"
                          onClick={() => userSelectHandler(user)}
                        >
                          {translateLang("update")}
                        </div>
                      </td>
                      <td className="text-left">
                        <div className="flex items-center gap-1">
                          {user.adminCount > 0 && (
                            <>
                              {nestedUsers[user.id]?.isLoading && (
                                <Icon
                                  icon="gg:spinner"
                                  className="text-xl animate-spin"
                                />
                              )}
                              {!nestedUsers[user.id]?.isLoading &&
                                !nestedUsers[user.id]?.isActive && (
                                  <Icon
                                    icon="mdi:plus-circle"
                                    onClick={() =>
                                      getNestedUsersHandler(user.id, true)
                                    }
                                    className="text-cyan-600 text-xl cursor-pointer"
                                  />
                                )}
                              {nestedUsers[user.id]?.isActive && (
                                <Icon
                                  icon="mdi:minus-circle"
                                  className="text-cyan-600 text-xl cursor-pointer"
                                  onClick={() =>
                                    getNestedUsersHandler(user.id, false)
                                  }
                                />
                              )}
                            </>
                          )}
                          <span>{user.username}</span>
                        </div>
                      </td>
                      <td>{user.balance}</td>
                      <td>{user.account_type ?? "Player"}</td>
                      <td>{user.lastLogin ?? "-"}</td>
                      <td>
                        {user.CreatedBy
                          ? user.CreatedBy?.username
                          : user.manager?.username}
                      </td>
                      <td>{user.status ?? "Active"}</td>
                    </tr>
                    {nestedUsers[user.id]?.isActive &&
                      renderNestedItems(user.id, 1)}
                  </Fragment>
                );
              })}
          </tbody>
        </table>
        <Pagination
          total={totalUsers}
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

export default UserTable;
