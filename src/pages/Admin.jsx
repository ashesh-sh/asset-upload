import React, { useState, useEffect } from "react";
import FilterBar from "../components/FilterBar";
import UserTable from "../components/UserTable";

function Admin() {
  return (
    <div className="main flex flex-col gap-5 w-full overflow-auto">
      <h1 className="text-3xl font-dark dark:text-white">
        Dashboard comming soon ...
      </h1>
      {/* <FilterBar
        selectedUser={selectedUser}
        searchText={searchText}
        setSearchText={setSearchText}
        searchHandler={searchHandler}
      />
      <UserTable
        users={users}
        isLoading={usersLoading}
        totalUsers={totalUsers}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        userSelectHandler={userSelectHandler}
        modalToggle={modalToggle}
      /> */}
    </div>
  );
}

export default Admin;
