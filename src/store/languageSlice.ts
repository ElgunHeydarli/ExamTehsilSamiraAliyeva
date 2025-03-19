import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Language {
  selectedLanguage: string;
}

const initialState: Language = {
  selectedLanguage: localStorage.getItem("language") || "az",
};

export const createLanguageSlice = createSlice({
  name: 'selectedLanguage',
  initialState,
  reducers: {
    setSelectedLanguage: (state, action: PayloadAction<string>) => {
      state.selectedLanguage = action.payload;
      localStorage.setItem("language", action.payload)
    },
  },
});

export const { setSelectedLanguage } = createLanguageSlice.actions;

export default createLanguageSlice.reducer;
