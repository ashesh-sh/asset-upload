import { Icon } from "@iconify/react";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { socket } from "../socket";
import { addMessage, getMessages } from "../store/chat/chat-actions";
import { chatActions } from "../store/chat/chat-slice";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
dayjs.extend(utc);
dayjs.extend(timezone);
function Message({ selectedChat, isHidden, setSelectedChat }) {
  const dispatch = useDispatch();
  const { messages, isLoading, isMoreLoading, totalMessages, isDisableScroll } =
    useSelector((state) => state.chat);
  const { adminDetails } = useSelector((state) => state.admin);
  const [page, setPage] = useState(1);
  const inputRef = useRef();
  const messageContainerRef = useRef();

  useEffect(() => {
    if (selectedChat?.id) {
      dispatch(getMessages(selectedChat.id, page));
      socket.emit("join room", {
        conversationId: selectedChat.id,
      });
      socket.emit("messageSeen", {
        chatId: selectedChat.id,
      });
    }
    return () => {
      socket.off("messageReceived");
    };
  }, [selectedChat, page, dispatch]);
  useEffect(() => {
    socket.on("messageReceived", (data) => {
      if (data.conversationId !== selectedChat.id) {
        console.log("this is the problem");
        return;
      }
      dispatch(
        chatActions.addMessage({
          message: data.message,
          type: data.senderId === adminDetails?.id ? "sent" : "received",
          time: new Date().toISOString(),
        })
      );
    });
    socket.on("messageNotification", (data) => {
      dispatch(
        chatActions.sortChatList({
          id: data.conversationId,
          message: data.message,
        })
      );
    });
  }, [selectedChat, dispatch, adminDetails?.id]);
  const sendMessageHandler = async (image) => {
    if (image || inputRef.current.value.length > 0) {
      dispatch(
        addMessage(socket, selectedChat.id, inputRef.current.value, image)
      );
      dispatch(
        chatActions.sortChatList({
          id: selectedChat.id,
          message: inputRef.current.value,
          isRead: true,
        })
      );
    }
    if (inputRef.current) inputRef.current.value = "";
  };
  useEffect(() => {
    if (!isDisableScroll && messageContainerRef.current) {
      messageContainerRef.current.scrollTop =
        messageContainerRef.current.scrollHeight;
    }
  }, [messages, isDisableScroll]);
  const loadMoreHandler = () => {
    setPage(page + 1);
    dispatch(getMessages(selectedChat.id, page + 1));
  };
  const imageUploadHandler = (e) => {
    const image = e.target.files[0];
    sendMessageHandler(image);
  };
  const goBackHandler = () => {
    setSelectedChat({});
  };
  return (
    <div
      className={`flex-col md:px-10 px-4 w-full ${
        isHidden ? "hidden" : "md:flex"
      }`}
    >
      <div className="flex md:py-5 py-1 border-b border-cyan-500 sticky top-0">
        <div className="card snap-start flex gap-4 rounded-xl p-2 items-center ">
          <Icon
            onClick={goBackHandler}
            icon="ph:arrow-left-bold"
            className="text-2xl md:hidden"
          />
          <div className="user rounded-full bg-red-500 h-[50px] w-[50px] flex justify-center items-center text-2xl font-bold text-white">
            {selectedChat?.username?.charAt(0).toUpperCase()}
          </div>
          <div className="info flex items-center">
            <h3 className="font-black text-xl"> {selectedChat?.username}</h3>
          </div>
        </div>
      </div>
      <div
        className="chats h-[65svh] snap-y flex flex-col mt-10 gap-4 overflow-y-scroll overscroll-contain"
        ref={messageContainerRef}
      >
        {totalMessages > page * 20 && (
          <div
            className="btn btn-primary flex items-center w-fit self-center justify-center gap-2"
            onClick={loadMoreHandler}
          >
            {isMoreLoading && (
              <Icon icon="gg:spinner" className="text-xl animate-spin" />
            )}
            Load More
          </div>
        )}

        {isLoading && (
          <Icon
            icon="gg:spinner"
            className="text-5xl self-center animate-spin"
          />
        )}
        {!isLoading && messages.length < 1 && (
          <span className="self-center opacity-50">
            Start Conversation with {selectedChat.username}
          </span>
        )}
        {!isLoading &&
          messages.map((message, index) => {
            const localTime = dayjs.utc(message.time).local();
            const formattedTime = localTime.format("hh:mm A");
            return (
              <div
                key={message.id + index}
                className={`message snap-end max-w-md w-fit px-4 py-2 ${
                  message.type === "received"
                    ? "self-start bg-[#f4f5f9]"
                    : "self-end bg-cyan-600 text-white"
                }  rounded-xl`}
              >
                {message?.message !== "" && <p>{message?.message}</p>}
                {message.imageURL && <img src={message.imageURL}  alt={}/>}
                <span
                  className={`text-xs mt-2 ${
                    message.type === "received" ? "float-left" : "float-right"
                  } flex gap-1 items-center`}
                >
                  <Icon icon="mdi:tick-all" className="inline-flex" />
                  {formattedTime}
                </span>
              </div>
            );
          })}
      </div>
      <div className="chat-footer pt-4 flex flex-col gap-2">
        <textarea
          ref={inputRef}
          rows="3"
          className="w-full border-2 border-cyan-500 rounded-xl resize-none p-2 caret-pink-500"
        ></textarea>
        <div className="flex items-center justify-between">
          <input
            type="file"
            className="hidden"
            accept="image/png, image/jpeg"
            id="imageUpload"
            onChange={imageUploadHandler}
          />
          <button className="group">
            <label htmlFor="imageUpload">
              <Icon
                icon="uil:image-upload"
                className="text-3xl bg-[#f4f5f9] p-1 rounded-md group-hover:bg-cyan-600 group-hover:text-white shadow-md"
              />
            </label>
          </button>
          <button
            className="btn btn-primary font-black pb-2 px-4"
            onClick={(e) => {
              e.preventDefault();
              sendMessageHandler();
            }}
          >
            Send message <Icon icon="ic:round-send" className="inline-flex" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Message;
