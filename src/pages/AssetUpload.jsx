import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import axios from "../config/axios.config";
import { toast } from "react-toastify";

function AssetUpload() {
  const [files, setFiles] = useState([]);
  const [platform, setPlatform] = useState();
  const [uploading, setUploading] = useState(false);

  //options
  const options = [
    {
      id: "android",
      name: "Android",
    },
    {
      id: "ios",
      name: "iOS",
    },
    {
      id: "webgl",
      name: "WebGL",
    },
    {
      id: "windows",
      name: "Windows",
    },
    {
      id: "linux",
      name: "Linux",
    },
  ];
  const platformCheckHandler = (e) => {
    const { value } = e.target;
    setPlatform(value);
  };
  const clearUploadHandler = () => {
    setFiles([]);
  };
  const closeOverlayHandler = () => {
    setUploading(false);
  };
  const uploadSubmitHandler = async (e) => {
    e.preventDefault();
    if (files.length < 1) {
      toast.error("Please select files");
      return;
    }
    if (!platform) {
      toast.error("Please select platform");
      return;
    }
    //set overlay true
    setUploading(true);
    for (let i = 0; i < files.length; i++) {
      const mainFile = files[i].file;
      const formdata = new FormData();
      formdata.append("platform", platform);
      formdata.append("file", mainFile);
      setFiles((files) => {
        return files.map((file, ind) => {
          return {
            ...file,
            isLoading: i == ind,
          };
        });
      });
      try {
        await axios.post("/game-assets", formdata);
        setFiles((files) => {
          return files.map((file, indx) => {
            return {
              ...file,
              isCompleted: i == indx ? true : file.isCompleted,
              isLoading: false,
            };
          });
        });
        console.log(files);
      } catch (error) {
        const { data } = await error.response;
        toast.error(data.errors?.[0]?.message);
      }
    }
    //set overlay false
    setUploading(false);
  };
  const fileUploadHandler = (e) => {
    const tempFiles = Array.from(e.target.files || []).map((file) => {
      return {
        file: file,
        isCompleted: false,
        isLoading: false,
      };
    });
    setFiles((files) => {
      return [...files, ...tempFiles];
    });
  };
  const removeFileHandler = (index) => {
    setFiles((files) => {
      return files.filter((_file, i) => i !== index);
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();

    const files = Array.from(e.dataTransfer.files);
    const tempFiles = files.map((file) => {
      return {
        file: file,
        isCompleted: false,
        isLoading: false,
      };
    });
    setFiles((files) => {
      return [...files, ...tempFiles];
    });
  };

  return (
    <div className="main flex flex-col gap-7 w-full">
      <div className="border-2 h-full rounded-md shadow-md p-5">
        <h1 className="text-md font-black dark:text-white">
          Upload Game Assets
        </h1>
        <div className="flex items-center justify-center w-full">
          <form className="flex flex-col gap-4 w-full items-center">
            {uploading && (
              <div className="overlay absolute inset-0 bg-black opacity-50 z-50 flex flex-col gap-5  items-center justify-center">
                <h1 className="text-white  text-3xl font-black">
                  You might not want to click other things
                </h1>
                <p className="text-white">
                  If you really need to then click close button
                </p>
                <button
                  className="btn bg-danger-500 text-white"
                  onClick={closeOverlayHandler}
                >
                  Close
                </button>
              </div>
            )}
            <div className="flex items-center justify-center w-full gap-4">
              <div className="flex flex-col gap-4 w-full h-full">
                <h3 className="text-lg font-bold dark:text-white">
                  Select Platform
                </h3>
                <ul
                  className="grid w-full gap-6 md:grid-cols-5"
                  onChange={platformCheckHandler}
                >
                  {options.map((option) => {
                    return (
                      <li key={option.id}>
                        <input
                          type="radio"
                          id={option.id}
                          value={option.id}
                          name="platform"
                          className="hidden peer"
                          required
                        />
                        <label
                          htmlFor={option.id}
                          className={`inline-flex items-center justify-between w-full p-5 text-gray-500  ${
                            platform == option.id
                              ? "bg-primary-700 peer-checked:text-white dark:peer-checked:text-primary-700 dark:peer-checked:bg-primary-300"
                              : "bg-white hover:bg-gray-100"
                          } border border-gray-200 rounded-lg cursor-pointer dark:hover:text-gray-300 dark:border-gray-700 dark:peer-checked:text-white peer-checked:border-primary-600 hover:text-gray-600  dark:text-gray-400 dark:bg-primary-800 dark:hover:bg-primary-700`}
                        >
                          <div className="block">
                            <div className="w-full text-lg font-semibold">
                              {option.name}
                            </div>
                          </div>
                          {platform === option.id && (
                            <Icon icon="mdi:tick" className="text-2xl" />
                          )}
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <div className="flex items-center justify-center bg-grey-lighter w-full h-full">
                  <label
                    htmlFor="files"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    className="w-full h-[75vh] py-40 flex flex-col items-center px-4 bg-white dark:bg-primary-700 dark:hover:bg-primary-600 text-blue rounded-lg shadow-lg tracking-wide uppercase border border-blue cursor-pointer hover:bg-primary-600 hover:text-white ease-in-out duration-300"
                  >
                    <Icon icon="icons8:upload-2" className="text-3xl" />
                    <span className="mt-2 text-base text-center leading-normal">
                      Select files or Drag here
                    </span>
                    <input
                      type="file"
                      id="files"
                      className="hidden"
                      multiple
                      onChange={fileUploadHandler}
                    />
                  </label>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="lists w-full h-[75vh] overflow-y-auto">
                  <ul className="space-y-3 text-sm">
                    {files.map((file, index) => {
                      return (
                        <li
                          key={index}
                          className="flex flex-col p-2 gap-2 shadow-md rounded-md border"
                        >
                          <div className="flex gap-2 items-center justify-between">
                            <div className="left flex gap-2 items-center">
                              {file.isLoading && (
                                <Icon
                                  icon="gg:spinner"
                                  className="flex-shrink-0 p-1 text-2xl animate-spin"
                                />
                              )}
                              {file.isCompleted && (
                                <Icon
                                  icon="mdi:tick"
                                  className="flex-shrink-0 rounded-full bg-blue-100 p-1 text-blue-600 text-2xl"
                                />
                              )}

                              <span className="text-gray-800 dark:text-gray-400 font-bold">
                                {file.file.name} ---&gt;{" "}
                                {parseFloat(file.file.size / 1000000).toFixed(
                                  2
                                )}{" "}
                                MB
                              </span>
                            </div>

                            <Icon
                              icon="carbon:close-outline"
                              onClick={() => removeFileHandler(index)}
                              className=" text-xl cursor-pointer text-red-500 hover:bg-red-500 hover:text-white rounded-full"
                            />
                          </div>
                          {/* <div className="flex w-full h-4 bg-gray-200 rounded-full overflow-hidden dark:bg-gray-700">
                        <div
                          className="flex flex-col justify-center overflow-hidden bg-primary-600 text-xs text-white text-center"
                          role="progressbar"
                          style={{ width: "100%" }}
                          aria-valuenow="57"
                          aria-valuemin="0"
                          aria-valuemax="100"
                        >
                          100%
                        </div>
                      </div> */}
                        </li>
                      );
                    })}
                  </ul>
                </div>
                {files.length > 0 && (
                  <div className="btn-group flex gap-4 items-center mt-14">
                    <button
                      type="button"
                      onClick={uploadSubmitHandler}
                      className="py-3 px-4 inline-flex justify-center items-center gap-2 rounded-md border border-transparent font-semibold bg-primary-600 text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all text-sm dark:focus:ring-offset-gray-800"
                    >
                      Upload
                      <Icon icon="icons8:upload-2" className="text-xl" />
                    </button>
                    <button
                      type="button"
                      onClick={clearUploadHandler}
                      className="py-3 px-4 inline-flex justify-center items-center gap-2 rounded-md border border-transparent font-semibold bg-red-500 text-white hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all text-sm dark:focus:ring-offset-gray-800"
                    >
                      Clear
                      <Icon icon="carbon:close-outline" className="text-xl" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AssetUpload;
