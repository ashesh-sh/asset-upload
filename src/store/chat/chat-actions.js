import { toast } from "react-toastify";
import axios from "../../config/axios.config";
import { chatActions } from "./chat-slice";
export const getChatList = () => async (dispatch) => {
  try {
    const { data } = await axios.get(`/chat/list`);
    // console.log(data);
    dispatch(chatActions.updateChatList(data.conversations));
  } catch (err) {
    const { data, status } = err.response;
    if (status !== 500) {
      return { message: data.message, status };
    }

    console.log(
      "Internal Server Error !! Please Render it to different component"
    );
  }
};
export const getMessages = (conversationId, page) => async (dispatch) => {
  try {
    if (page == 1) {
      dispatch(chatActions.updateLoading(true));
    } else {
      dispatch(chatActions.updateMoreLoading(true));
    }
    const { data } = await axios.get(
      `/chat/messages/${conversationId}?page=${page}`
    );
    if (page === 1) {
      dispatch(
        chatActions.updateMessages({
          messages: data.messages,
          totalMessages: data.totalMessages,
        })
      );
    } else {
      dispatch(chatActions.addMessages(data.messages));
    }
  } catch (err) {
    const { data, status } = err.response;
    dispatch(chatActions.updateLoading(false));
    dispatch(chatActions.updateMoreLoading(false));
    toast.error("Unable to load messages. Please try again later!");
  }
};
export const addMessage =
  (socket, conversationId, message, image) => async (dispatch) => {
    dispatch(
      chatActions.addMessage({
        message: message,
        imageURL: image ? URL.createObjectURL(image) : undefined,
        type: "sent",
        time: new Date().toISOString(),
      })
    );
    try {
      const formData = new FormData();
      formData.append("chatId", conversationId);
      formData.append("message", message);
      if (image) {
        formData.append("image", image);
      }
      const { data } = await axios.post(`/chat/messages/create`, formData);
      socket.emit("message", {
        conversationId: conversationId,
        message: message,
        imageURL: data.message.image ? data.message.image : undefined,
      });
      return { status: 200, image: data.message.image };
    } catch (err) {
      const { data, status } = err.response;
      if (status !== 500) {
        return { message: data.message, status };
      }
    }
  };
