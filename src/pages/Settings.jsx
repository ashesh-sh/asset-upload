import React, { useState } from "react";
import translateLang from "../config/locale";
import { useDispatch, useSelector } from "react-redux";
import { changePassword } from "../store/admin/admin-actions";
import { Icon } from "@iconify/react";

function Settings() {
  const [body, setBody] = useState({
    old_password: "",
    new_password: "",
    confirm_new_password: "",
  });
  const onChangeHandler = (e) => {
    e.preventDefault();
    setBody((body) => {
      return {
        ...body,
        [e.target.name]: e.target.value,
      };
    });
  };
  const dispatch = useDispatch();
  const submitHandler = (e) => {
    if (saveLoading) return;
    e.preventDefault();
    dispatch(changePassword(body));
  };
  const { adminDetails, saveLoading } = useSelector((state) => state.admin);
  return (
    <div className="main flex flex-col gap-7 grow w-full overflow-auto dark:text-white">
      <div className="border-2 rounded-md shadow-md p-5">
        <form className="flex flex-col gap-4 w-1/2" onSubmit={submitHandler}>
          <div className="flex items-center gap-7">
            <label htmlFor="account" className="flex-1 text-right">
              {translateLang("account")}:{" "}
            </label>
            <input
              type="text"
              id="account"
              disabled
              placeholder={adminDetails?.username}
              className="disabled:opacity-75 cursor-not-allowed px-2 py-1 border-2  rounded-md flex-1"
            />
          </div>
          <div className="flex items-center gap-7">
            <label htmlFor="password" className="flex-1 text-right">
              {translateLang("current_password")}:{" "}
            </label>
            <input
              type="password"
              id="password"
              name="old_password"
              onChange={onChangeHandler}
              value={body.old_password}
              placeholder={translateLang("current_password")}
              className="disabled:opacity-75 px-2 py-1 border-2 border-cyan-500 rounded-md flex-1"
            />
          </div>
          <div className="flex  items-center gap-7">
            <label htmlFor="new-password" className="flex-1 text-right">
              {translateLang("new_password")}:{" "}
            </label>
            <input
              type="password"
              id="new-password"
              name="new_password"
              onChange={onChangeHandler}
              value={body.new_password}
              placeholder={translateLang("new_password")}
              className="disabled:opacity-75 px-2 py-1 border-2 border-cyan-500 rounded-md flex-1"
            />
          </div>
          <div className="flex  items-center gap-7">
            <label htmlFor="confirm-password" className="flex-1 text-right">
              {translateLang("confirm_password")}:{" "}
            </label>
            <input
              type="password"
              id="confirm-password"
              name="confirm_new_password"
              onChange={onChangeHandler}
              value={body.confirm_new_password}
              placeholder={translateLang("confirm_password")}
              className="disabled:opacity-75 px-2 py-1 border-2 border-cyan-500 rounded-md flex-1"
            />
          </div>

          <button
            type="submit"
            disabled={saveLoading}
            className="btn justify-center flex btn-primary w-1/2 self-end items-center gap-2"
          >
            {saveLoading && (
              <Icon icon="gg:spinner" className="text-xl animate-spin" />
            )}
            <span>{translateLang("save")}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default Settings;
