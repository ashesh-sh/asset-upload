import React, { useState } from "react";
import { useRef } from "react";
import { useEffect } from "react";
import { useSelector } from "react-redux";

function Terminal({
  inputRef,
  inputValue,
  setInputValue,
  terminalInputs,
  setTerminalInputs,
  terminalOutputs,
  setTerminalOutputs,
  onSubmit,
  historyKeyHandler,
  toggleModal,
  isMinimized,
  minimizeHandler,
}) {
  const { adminDetails } = useSelector((state) => state.admin);

  let plat = "";
  const environment = localStorage.getItem("env");
  switch (environment) {
    case "s7-dev":
      plat = "Super7 Dev";
      break;
    case "s7-prod":
      plat = "Super7 Production";
      break;
    case "ss-dev":
      plat = "Sweepstake Dev";
      break;
    case "ss-prod":
      plat = "Sweepstake Production";
      break;

    default:
      plat = "Super 7 Dev";
      break;
  }

  useEffect(() => {
    if (open) {
      setTimeout(() => {
        setInputValue("");
      }, 0);
      inputRef.current.focus();
    }
    return () => {
      setInputValue("");
    };
  }, [open]);

  const onInput = () => {
    setTerminalInputs((inp) => [...inp, inputValue]);
    setTerminalOutputs((outp) => {
      return [
        ...outp,
        <label className="text-md">
          {adminDetails?.username}@{plat}:~$ &nbsp;{inputValue}
        </label>,
      ];
    });
    onSubmit(inputValue);
    setInputValue("");
  };
  //sudesh trying to scroll to bottom of terminal
  const outputRef = useRef(null);
  useEffect(() => {
    const out = outputRef.current;

    if (out) {
      out.scrollTop = out.scrollHeight;
    }
  }, [terminalOutputs]);

  return (
    <div
      className={`flex flex-col gap-2 w-full p-3 h-fit bg-slate-900 rounded-lg ${
        isMinimized ? "shadow-inner shadow-slate-100/50" : ""
      }`}
    >
      <div className="flex items-center">
        <div className="controls flex gap-2 ">
          <div className="dot dot-red" onClick={toggleModal}></div>
          <div className="dot dot-green" onClick={minimizeHandler}></div>
        </div>
        <div className="text-center w-full text-lg font-black text-white">
          Terminal
        </div>
      </div>

      <div
        className={`flex flex-col ${
          isMinimized ? "h-0" : "h-[600px]"
        } overflow-y-auto  transition-all duration-200 ease-in`}
        id="output"
        ref={outputRef}
      >
        {terminalOutputs.map((output, i) => {
          return (
            <div key={i} className="w-full flex text-slate-400">
              {output}
            </div>
          );
        })}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onInput();
          }}
          className="w-full "
        >
          <div className="w-full flex">
            <label className="text-md text-yellow-600" htmlFor="command">
              {adminDetails?.username}@{plat}:~$ &nbsp;
            </label>
            <input
              ref={inputRef}
              type="text"
              id="command"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="border-none grow bg-transparent outline-none text-md text-primary-400 command"
              onKeyDown={historyKeyHandler}
            />
          </div>
        </form>
        <div
          onClick={() => inputRef.current.focus()}
          className="grow w-full  pb-10"
        ></div>
      </div>
    </div>
  );
}

export default Terminal;
