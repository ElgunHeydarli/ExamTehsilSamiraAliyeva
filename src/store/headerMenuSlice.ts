import { createSlice } from '@reduxjs/toolkit';

interface HeaderMenuSlice {
  toggle: boolean;
}

const initialState: HeaderMenuSlice = {
  toggle: false,
};

export const createHeaderMenuSlice = createSlice({
  name: 'headerToggle',
  initialState,
  reducers: {
    setToggle: (state) => {
      state.toggle = !state.toggle;
    },
    setFalse: (state) => {
      state.toggle = false;
    },
  },
});

export const { setToggle, setFalse } = createHeaderMenuSlice.actions;
export default createHeaderMenuSlice.reducer;
