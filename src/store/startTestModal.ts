import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface StartTestModal {
  modal: boolean;
}

const InitialState: StartTestModal = {
  modal: false,
};

export const StartTestModalSlice = createSlice({
  name: 'startTestModalState',
  initialState: InitialState,
  reducers: {
    setModal: (state, action: PayloadAction<boolean>) => {
      state.modal = action.payload;
    },
  },
});

export const { setModal } = StartTestModalSlice.actions;
export default StartTestModalSlice.reducer;