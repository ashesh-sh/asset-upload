import React from "react";
import translateLang from "../config/locale";
import { Icon } from "@iconify/react";
import { useEffect } from "react";
import axios from "../config/axios.config";
import { useState } from "react";

function DownloadCount() {
  const [download, setDownload] = useState({
    iosDownloadCount: 0,
    androidDownloadCount: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // fetch("https://dev-microapi.super7.us/api/v1/games/downloadCount")
    //   .then((response) => response.json())
    //   .then((json) => console.log(json));
    axios
      .get("https://dev-microapi.super7.us/api/v1/games/downloadCount")
      .then((response) => {
        setDownload(response.data);
        setIsLoading(false);
      });
  }, []);
  return (
    <div className="main flex flex-col gap-7 grow w-full overflow-auto">
      <div className="border-2 text-center rounded-md shadow-md p-5">
        <h1 className="text-2xl font-bold">
          {translateLang("download_count")}
        </h1>
        <p className="text-sm font-bold mb-20">
          {translateLang("download_count_p")}
        </p>
        <div className="flex items-center justify-around">
          <div className="flex gap-7 items-center">
            <div className="flex flex-col gap-1 items-center">
              <Icon icon="bxl:play-store" className="text-4xl text-cyan-600" />

              <h1 className="text-xl font-bold">Play Store</h1>
            </div>
            <span className="text-6xl font-bold text-cyan-600">
              {isLoading ? (
                <Icon icon="gg:spinner" className="animate-spin text-3xl" />
              ) : (
                download.androidDownloadCount
              )}
            </span>
          </div>
          <div className="flex gap-7 items-center">
            <div className="flex flex-col gap-1 items-center">
              <Icon
                icon="ri:app-store-line"
                className="text-4xl text-cyan-600"
              />

              <h1 className="text-xl font-bold">App Store</h1>
            </div>
            <span className="text-6xl font-bold text-cyan-600">
              {isLoading ? (
                <Icon icon="gg:spinner" className="animate-spin text-3xl" />
              ) : (
                download.iosDownloadCount
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DownloadCount;
