// for books & lessons inner whatsapp number state manage

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface WpNumberInterface {
  wpNumber: string;
}

const initialState: WpNumberInterface = {
  wpNumber: '',
};

export const createWpNumberSlice = createSlice({
  name: 'wpNumberState',
  initialState,
  reducers: {
    setWpNumber: (state, action: PayloadAction<string>) => {
      state.wpNumber = action.payload;
    },
  },
});

export const { setWpNumber } = createWpNumberSlice.actions;

export default createWpNumberSlice.reducer;
