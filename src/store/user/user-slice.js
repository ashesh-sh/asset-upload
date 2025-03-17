import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    usersLoading: false,
    isLoading: false,
    selectedUser: null,
    users: [],
    totalUsers: 0,
    isUpdated: false,
    saveLoading: false,
    nestedUsers: {},
  },
  reducers: {
    updateUsers: (state, action) => {
      state.users = action.payload.users;
      state.totalUsers = action.payload.totalUsers;
      state.usersLoading = false;
    },
    updateLoading: (state, action) => {
      state.isLoading = true;
    },
    updateSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },
    updateUsersLoading: (state, action) => {
      state.usersLoading = action.payload;
    },
    updateSingleUser: (state, action) => {
      state.isUpdated = action.payload;
    },
    updateSaveLoading: (state, action) => {
      state.saveLoading = action.payload;
    },
    updateNestedUsers: (state, action) => {
      state.nestedUsers[action.payload.id] = {
        ...state.nestedUsers[action.payload.id],
        isLoading: action.payload.isLoading,
        users: action.payload.users,
        isActive: action.payload.isActive,
      };
    },
    toggleNestedUsers: (state, action) => {
      state.nestedUsers[action.payload.id] = {
        ...state.nestedUsers[action.payload.id],
        isActive: action.payload.isActive,
        isLoading: false,
      };
    },
  },
});

export const userActions = userSlice.actions;
export default userSlice;
