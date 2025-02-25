import React, { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { useDispatch } from "react-redux";
import { getCurrentAdminDetails } from "../../store/admin/admin-actions";
import { useNavigate } from "react-router-dom";
import axios from "../../config/axios.config";
import Terminal from "../Terminal";
function TerminalModal(props) {
  const { open, toggleModal, isMinimized, minimizeHandler } = props;
  const dispatch = useDispatch();
  const [terminalOutputs, setTerminalOutputs] = useState([
    "Welcome to Terminal!",
    "Player Balance: bl/[username]",
    "Recharge Format: rc/[username]/[amount]",
    "Redeem Format: rd/[username]/[amount]",
  ]);
  const [terminalInputs, setTerminalInputs] = useState([]);

  const [currentInputIndex, setCurrentInputIndex] = useState(-1);
  const [currentInput, setCurrentInput] = useState("");
  const navigate = useNavigate();
  const onSubmit = (inputData) => {
    if (inputData.startsWith("bl")) {
      let username = inputData.split("/")[1];
      playerBalance({
        username: username,
      });
      return;
    }
    if (inputData.startsWith("goto")) {
      navigateFromShortcode(inputData);
      return;
    }
    if (inputData == "clear") {
      setTerminalOutputs([]);
      return;
    }
    if (inputData == "help") {
      const info = [
        "Player Balance: bl/[username]",
        "Recharge Format: rc/[username]/[amount]",
        "Redeem Format: rd/[username]/[amount]",
      ];

      setTerminalOutputs((data) => [...data, ...info]);
      return;
    }
    if (inputData.startsWith("rc")) {
      let username = inputData.split("/")[1];
      let amount = inputData.split("/")[2];
      if (Number.isNaN(parseFloat(amount))) {
        setTerminalOutputs((data) => [...data, "Invalid amount"]);
        return;
      }
      rechargePlayer({
        username: username,
        balance: parseFloat(amount),
      });
      return;
    }
    if (inputData.startsWith("rd")) {
      let username = inputData.split("/")[1];
      let amount = inputData.split("/")[2];
      if (Number.isNaN(parseFloat(amount))) {
        setTerminalOutputs((data) => [...data, "Invalid amount"]);
        return;
      }
      redeemPlayer({
        username: username,
        balance: parseFloat(amount),
      });
      return;
    }
    setCurrentInput(inputData);
    setTerminalOutputs((data) => [...data, `${inputData} is Invalid command`]);
    if (currentInput.trim() !== "") {
      setTerminalInputs([...terminalInputs, currentInput]);
      setCurrentInput("");
      setCurrentInputIndex(-1);
    }
  };
  const navigateFromShortcode = (shortcode) => {
    switch (shortcode) {
      case "goto tr":
        navigate("/transaction");
        break;
      case "goto trp":
        navigate("/transaction-player");
        break;
      case "goto gm":
        navigate("/games-management");
        break;
    }
  };
  const playerBalance = async (body) => {
    try {
      setTerminalOutputs((data) => [
        ...data,
        `Searching balance of ${body.username} .....`,
      ]);
      const { data, status } = await axios.get(
        `/player/list?search=${body.username}`
      );
      const player = data.data.find((p) => p.username === body.username);
      const message = player
        ? `Balance of ${body.username} is ${player.balance}`
        : `Player ${body.username} not found`;
      setTerminalOutputs((data) => [...data, message]);
    } catch (err) {
      console.log(err);
      const { data, status } = err.response;
      setTerminalOutputs((d) => [...d, data?.errors[0]?.message]);
    }
  };
  const rechargePlayer = async (body) => {
    try {
      setTerminalOutputs((data) => [
        ...data,
        `Recharging to ${body.username} .....`,
      ]);
      await axios.post(`/player/recharge`, body);
      setTerminalOutputs((data) => [
        ...data,
        `Recharged ${body.balance} to ${body.username}`,
      ]);
      dispatch(getCurrentAdminDetails(true));
    } catch (err) {
      console.log(err);
      const { data, status } = err.response;
      setTerminalOutputs((d) => [...d, data?.errors[0]?.message]);
    }
  };
  const redeemPlayer = async (body) => {
    try {
      setTerminalOutputs((data) => [
        ...data,
        `Redeeming to ${body.username} .....`,
      ]);
      await axios.post(`/player/redeem`, body);
      setTerminalOutputs((data) => [
        ...data,
        `Redeemed ${body.balance} to ${body.username}`,
      ]);
      dispatch(getCurrentAdminDetails(true));
    } catch (err) {
      console.log(err);
      const { data, status } = err.response;
      setTerminalOutputs((d) => [...d, data?.errors[0]?.message]);
    }
  };
  const historyKeyHandler = (event) => {
    if (event.key === "ArrowUp") {
      const newIndex = currentInputIndex - 1;
      if (newIndex >= 0 && newIndex < terminalInputs.length) {
        setCurrentInputIndex(newIndex);
        setCurrentInput(terminalInputs[newIndex]);
      }
    } else if (event.key === "ArrowDown") {
      const newIndex = currentInputIndex + 1;
      if (newIndex < terminalInputs.length) {
        setCurrentInputIndex(newIndex);
        setCurrentInput(terminalInputs[newIndex]);
      } else {
        setCurrentInputIndex(-1);
        setCurrentInput("");
      }
    }
  };

  const inputRef = useRef();
  const [inputValue, setInputValue] = useState();

  return (
    <>
      {open && (
        <div className="terminal-block">
          <div
            className={`overlay bg-black opacity-70 absolute ${
              !isMinimized ? "inset-0" : ""
            } z-[100]`}
          ></div>

          <div
            id="Resizable"
            className="card shadow-md rounded-lg absolute z-[200] max-w-4xl w-3/4 bottom-0 flex"
          >
            <div className="card-body terminal w-full">
              <Terminal
                terminalInputs={terminalInputs}
                terminalOutputs={terminalOutputs}
                setTerminalInputs={setTerminalInputs}
                setTerminalOutputs={setTerminalOutputs}
                onSubmit={onSubmit}
                inputRef={inputRef}
                inputValue={inputValue}
                setInputValue={setInputValue}
                historyKeyHandler={historyKeyHandler}
                toggleModal={toggleModal}
                minimizeHandler={minimizeHandler}
                isMinimized={isMinimized}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TerminalModal;
