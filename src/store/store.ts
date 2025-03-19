import { configureStore } from '@reduxjs/toolkit';
import HeaderToggleReducer from '../store/headerMenuSlice';
import SelectedLanguageReducer from '../store/languageSlice';

export const store = configureStore({
    reducer: {
        headerToggle: HeaderToggleReducer,
        selectedLanguage: SelectedLanguageReducer,
    },
});