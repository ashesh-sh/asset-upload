import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    chatList: [],
    messages: [],
    isLoading: false,
    isMoreLoading: false,
    isDisableScroll: false,
    totalMessages: 0,
  },
  reducers: {
    updateChatList: (state, action) => {
      state.chatList = action.payload;
    },
    sortChatList: (state, action) => {
      const itemIndex = state.chatList.findIndex((el) => {
        return el.id === action.payload.id;
      });
      if (itemIndex > -1) {
        const item = state.chatList[itemIndex];
        item.latestMessage = action.payload.message;
        item.isRead = action.payload.isRead ? true : false;
        state.chatList.splice(itemIndex, 1);
        state.chatList.unshift(item);
      }
    },
    readChatList: (state, action) => {
      const itemIndex = state.chatList.findIndex((el) => {
        return el.id === action.payload.id;
      });
      state.chatList[itemIndex].isRead = true;
    },
    updateMessages: (state, action) => {
      state.isLoading = false;
      state.isDisableScroll = false;
      state.messages = action.payload.messages;
      state.totalMessages = action.payload.totalMessages;
    },
    addMessage: (state, action) => {
      state.isDisableScroll = false;
      state.messages = [...state.messages, action.payload];
    },
    addMessages: (state, action) => {
      state.isMoreLoading = false;
      state.messages = [...action.payload, ...state.messages];
      state.isDisableScroll = true;
    },
    updateLoading(state, action) {
      state.isLoading = action.payload;
      state.totalMessages = 0;
    },
    updateMoreLoading(state, action) {
      state.isMoreLoading = action.payload;
    },
  },
});

export const chatActions = chatSlice.actions;
export default chatSlice;
