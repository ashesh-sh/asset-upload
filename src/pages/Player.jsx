import React, { useState, useEffect } from "react";
import FilterBar from "../components/FilterBar";
import UserTable from "../components/UserTable";
import { useSelector, useDispatch } from "react-redux";
import { getPlayerById, getPlayers } from "../store/player/player-actions";
import { playerActions } from "../store/player/player-slice";
function Player() {
  const { players, totalPlayers, selectedPlayer, isLoading } = useSelector(
    (state) => state.player
  );
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  useEffect(() => {
    dispatch(getPlayers(currentPage, searchText));
    return () => {
      dispatch(playerActions.updateSelectedUser(null));
    };
  }, [currentPage]);
  const searchHandler = (e) => {
    e.preventDefault();
    dispatch(getPlayers(1, searchText));
  };
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);
  const modalToggle = () => setIsModalOpen(!isModalOpen);
  const userSelectHandler = (player) => {
    dispatch(getPlayerById(player));
  };
  return (
    <div className="main flex flex-col gap-5 w-full overflow-auto">
      <FilterBar
        selectedUser={selectedPlayer}
        searchHandler={searchHandler}
        searchText={searchText}
        setSearchText={setSearchText}
      />
      <UserTable
        isLoading={isLoading}
        users={players}
        totalUsers={totalPlayers}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        userSelectHandler={userSelectHandler}
        modalToggle={modalToggle}
      />
    </div>
  );
}

export default Player;
