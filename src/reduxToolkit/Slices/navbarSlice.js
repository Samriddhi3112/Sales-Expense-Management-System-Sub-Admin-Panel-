import { createSlice } from "@reduxjs/toolkit";

let initialState = {
  name: "",
};
export const navbarSlice = createSlice({
  name: "navbarSlice",
  initialState,
  reducers: {
    updateNavName: (state, action) => {
      state.name = action.payload;
    },
  },
});

export const { updateNavName } = navbarSlice.actions;
