import { Icon } from "@iconify/react";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Message from "../components/Message";
import { getChatList } from "../store/chat/chat-actions";
import { useNavigate } from "react-router-dom";

dayjs.extend(utc);
dayjs.extend(timezone);

function Chat() {
  const [selectedChat, setSelectedChat] = useState({});
  const [isMobile, setIsMobile] = useState(
    window.innerWidth > 768 ? false : true
  );
  const { chatList } = useSelector((state) => state.chat);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    dispatch(getChatList());
  }, [dispatch]);
  useEffect(() => {
    if (!selectedChat.id && chatList.length > 0 && !isMobile) {
      setSelectedChat(chatList[0]);
    }
  }, [chatList, selectedChat, isMobile]);
  const selectChatHandler = (chat) => {
    setSelectedChat(chat);
  };
  const handleResize = () => {
    if (window.innerWidth < 768) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);
  });
  const splitText = (name) => {
    return name?.charAt(0)?.toUpperCase();
  };
  return (
    <div className="flex w-full md:p-5 p-0">
      <div
        className={`flex flex-col gap-5  p-5 bg-[#f4f5f9] rounded-2xl  mx-auto ${
          isMobile && selectedChat.id ? "hidden" : "min-w-full md:min-w-[350px]"
        }`}
      >
        <div className="chat-header h-fit w-full flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Icon
              icon="ph:arrow-left-bold"
              className="text-2xl md:hidden"
              onClick={() => navigate("/")}
            />
            <h1 className="text-2xl font-medium">Chats</h1>
          </div>
          <Icon
            icon="majesticons:search-line"
            className="text-2xl text-slate-400 hidden"
          />
        </div>
        <div className="users snap-y flex flex-col gap-4 overflow-y-scroll overscroll-contain md:h-[80svh] h-[100svh]">
          {chatList.map((chat) => {
            const localTime = chat.latestMessageTime
              ? dayjs.utc(chat.latestMessageTime).local()
              : undefined;
            const formattedTime = localTime ? localTime.format("hh:mm A") : "";
            return (
              <div
                key={chat.id}
                onClick={() => selectChatHandler(chat)}
                className={`${
                  selectedChat.id == chat.id
                    ? "bg-cyan-600 shadow-xl text-white"
                    : "hover:bg-cyan-600 hover:shadow-xl group"
                } card snap-start flex gap-4 rounded-xl p-2  items-center transition-all`}
              >
                <div
                  className={`${
                    selectedChat.id == chat.id
                      ? "bg-white text-cyan-600"
                      : " bg-cyan-600 text-white"
                  } user rounded-full group-hover:bg-white h-[60px] w-[90px] flex justify-center items-center text-2xl group-hover:text-cyan-600  font-black`}
                >
                  {splitText(chat.username)}
                </div>
                {chat.isOnline ? (
                  <Icon
                    icon="material-symbols:circle"
                    className="text-2xl text-green-500"
                  />
                ) : (
                  <Icon
                    icon="material-symbols:circle"
                    className="text-2xl text-gray-300"
                  />
                )}

                <div
                  className={`${
                    selectedChat.id == chat.id
                      ? "text-white "
                      : "group-hover:text-white"
                  } info w-full`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-black">{chat.username}</h3>
                    <div className=" text-xs">{formattedTime}</div>
                  </div>

                  <p>
                    {chat.latestMessage?.length > 20
                      ? chat.latestMessage?.substring(0, 20) + " .."
                      : chat.latestMessage}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Message
        selectedChat={selectedChat}
        setSelectedChat={setSelectedChat}
        isHidden={isMobile && !selectedChat.id}
      />
    </div>
  );
}

export default Chat;
