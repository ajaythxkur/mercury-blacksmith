import { createSlice } from "@reduxjs/toolkit";
var initialState = {
  account: undefined
};
export const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    setAccount(state, action) {
      state.account = action.payload;
      return state;
    },
    clearAccount(state, initialState) {
      state = initialState;
      return state;
    }
  },
});

export const { setAccount, clearAccount } = accountSlice.actions;
export default accountSlice.reducer;
