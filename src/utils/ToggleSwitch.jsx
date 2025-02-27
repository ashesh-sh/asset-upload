import React from "react";
import { Icon } from "@iconify/react";

const ToggleSwitch = ({
  toggle,
  mode,
  checkedIcon,
  unCheckedIcon,
  changeBackground = false,
}) => {
  return (
    <>
      <label className="flex cursor-pointer select-none items-center">
        <div className="relative">
          <input
            type="checkbox"
            checked={mode}
            onChange={toggle}
            className="sr-only"
          />
          <div
            className={`"block h-8 w-14 rounded-full ${
              changeBackground
                ? mode
                  ? "bg-primary-600"
                  : "bg-danger-600"
                : "bg-primary-600"
            } dark:bg-secondary-600"`}
          ></div>
          <div
            className={`absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white transition ${
              mode ? "translate-x-full" : ""
            }`}
          >
            <span className={`${mode ? "text-dark-900" : "hidden"}`}>
              <Icon icon={checkedIcon} />
            </span>
            <span className={`${mode ? "hidden" : "text-dark-900"}`}>
              <Icon icon={unCheckedIcon} />
            </span>
          </div>
        </div>
      </label>
    </>
  );
};

export default ToggleSwitch;
