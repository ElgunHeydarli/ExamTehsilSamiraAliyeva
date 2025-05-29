import { configureStore } from '@reduxjs/toolkit';
import HeaderToggleReducer from '../store/headerMenuSlice';
import VideoToggleReducer from '../store/videoSlice';
import SelectedLanguageReducer from '../store/languageSlice';
import WpNumberReducer from "../store/wpNumberSlice";
import StartTestModalReducer from "../store/startTestModal";

export const store = configureStore({
    reducer: {
        headerToggle: HeaderToggleReducer,
        selectedLanguage: SelectedLanguageReducer,
        wpNumberState: WpNumberReducer,
        videoState: VideoToggleReducer,
        startTestModalState: StartTestModalReducer,
    },
});