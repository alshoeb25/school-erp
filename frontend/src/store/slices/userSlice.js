import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  profile: null,
  preferences: {},
  isLoading: false,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload;
    },
    updateProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload };
    },
    setPreferences: (state, action) => {
      state.preferences = action.payload;
    },
    clearProfile: (state) => {
      state.profile = null;
      state.preferences = {};
    },
  },
});

export const { setProfile, updateProfile, setPreferences, clearProfile } = userSlice.actions;
export default userSlice.reducer;
