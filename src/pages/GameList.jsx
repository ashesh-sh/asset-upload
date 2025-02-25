import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getUserById, getUsers } from "../store/user/user-actions";
import SearchBar from "../components/SearchBar";
import GameTable from "../components/GameTable";
import { getGamesList } from "../store/games-list/games-list-action";

function GameList() {
  const { gameList, isLoading } = useSelector((state) => state.gameList);
  const [searchText, setSearchText] = useState("");
  const searchHandler = (e) => {
    e.preventDefault();
    dispatch(getGamesList(searchText));
  };
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getGamesList());
  }, [dispatch]);
  return (
    <div className="main flex flex-col gap-5 w-full overflow-auto">
      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
        searchHandler={searchHandler}
      />
      <GameTable gameList={gameList} />
    </div>
  );
}

export default GameList;
