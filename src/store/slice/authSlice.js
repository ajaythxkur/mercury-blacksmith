import { createSlice } from "@reduxjs/toolkit";
var initialState = {
  oauth2: undefined,
  userInfo: undefined,
  aptosAccount: undefined,
  solanaAccount: undefined
};
export const authSlice = createSlice({
  name: "oauth",
  initialState,
  reducers: {
    setOAuth2(state, action) {
      state.oauth2 = action.payload;
      return state;
    },
    setuserInfo(state, action) {
      state.userInfo = action.payload;
      return state;
    },
    setAptosAccount(state, action) {
      state.aptosAccount = action.payload;
      return state;
    },
    setSolanaAccount(state, action) {
      state.solanaAccount = action.payload;
      return state;
    },
    clearOAuth(state, initialState) {
      state = initialState;
      return state;
    },
  },
});

export const { setOAuth2, clearOAuth, setuserInfo, setAptosAccount } = authSlice.actions;
export default authSlice.reducer;
