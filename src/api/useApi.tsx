import axios from 'axios';
import { useSelector } from 'react-redux';

export const base = "https://tehsil.avtoicare.az/api/v1/";

export const useApi = () => {

    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const instance = axios.create({ baseURL: base, headers: { "Accept-Language": lang } });

    return { instance, base }
}