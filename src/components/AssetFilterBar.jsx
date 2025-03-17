import React, { useState } from 'react';
import DatePicker from 'react-datepicker';

import 'react-datepicker/dist/react-datepicker.css';
import translateLang from '../config/locale';

function AssetFilterBar({
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  searchHandler,
  searchText,
  setSearchText,
  changeDate,
  hideSearch,
}) {
  return (
    <>
      <div className="flex flex-wrap gap-4 items-center py-2">
        <form className="flex gap-4 items-center">
          <label htmlFor="game-slug">Game Name or Slug</label>
          <input
            type="text"
            value={searchText}
            id="game-slug"
            placeholder="Game Name or Slug"
            className="border-2 rounded px-2 py-1"
          />

          <select className="border-2 rounded px-2 py-1">
            <option value="Select Language">Select Language</option>
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
          </select>
          <select className="border-2 rounded px-2 py-1">
            <option value="Select Platform">Select Platform</option>
            <option value="Android">Android</option>
            <option value="iOs">iOs</option>
            <option value="WebGL">WebGL</option>
            <option value="Windows">Windows</option>
            <option value="Linux">Linux</option>
          </select>
        </form>
      </div>
      {/* <div className="flex flex-wrap gap-4 items-center py-2">
        {!hideSearch && (
          <div className="flex gap-4 items-center">
            <label htmlFor="account" className="font-bold">
              {translateLang("customer")}
            </label>
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              id="account"
              placeholder={translateLang("account_or_nickname")}
              className="border-2 rounded px-2 py-1"
            />
          </div>
        )}
        <div className="flex items-center gap-4">
          <div className="font-bold">{translateLang("period")}: </div>
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            showTimeSelect
            dateFormat="Pp"
            className="border-2 rounded px-2 py-1"
          />
          <div>~</div>
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            showTimeSelect
            dateFormat="Pp"
            className="border-2 rounded px-2 py-1"
          />
        </div>

        <button className="btn btn-primary" onClick={searchHandler}>
          {translateLang("search")}
        </button>
      </div>
      <div className="actions flex w-full justify-start gap-4 py-2">
        <div
          className="btn btn-primary w-fit px-4"
          onClick={() => changeDate("month")}
        >
          {translateLang("this_month")}
        </div>
        <div
          className="btn btn-primary w-fit px-4"
          onClick={() => changeDate("week")}
        >
          {translateLang("this_week")}
        </div>
        <div
          className="btn btn-primary w-fit px-4"
          onClick={() => changeDate("yesterday")}
        >
          {translateLang("yesterday")}
        </div>
        <div
          className="btn btn-primary w-fit px-4"
          onClick={() => changeDate("today")}
        >
          {translateLang("today")}
        </div>
      </div> */}
    </>
  );
}

export default AssetFilterBar;
