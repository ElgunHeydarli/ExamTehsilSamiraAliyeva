import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface VideoSlice {
  isVideo: number | null;
}

const initialState: VideoSlice = {
  isVideo: null,
};

export const createVideoSlice = createSlice({
  name: 'videoState',
  initialState,
  reducers: {
    setVideo: (state, action: PayloadAction<number | null>) => {
      state.isVideo = action.payload;
    },
  },
});

export const { setVideo } = createVideoSlice.actions;
export default createVideoSlice.reducer;
