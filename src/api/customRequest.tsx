// Created by azadev
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useApi } from './useApi';
import { useSelector } from 'react-redux';

/**
 * @author **Azadev**
 * This code provided by me
 */

export default function useGetRequest<T>
    (endpoint: string, key: string, auth?: boolean, options?: { enabled: boolean }) {

    const { instance } = useApi();
    const token = localStorage.getItem("tkn_education");

    const language = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const queryClient = useQueryClient();

    const fetchData = async () => {
        try {
            const res = await instance.get(`${endpoint}`, {
                headers: {
                    "Accept-Language": language,
                    "Authorization": auth ? `Bearer ${token}` : "",
                }
            });
            return res.data;
        } catch (err) {
            console.log(err);
        }
    };

    const {
        data: innerData,
        isLoading: dataLoading,
        isError: dataError,
    } = useQuery<T>({
        queryKey: [key, language],
        queryFn: fetchData,
        enabled: options?.enabled !== undefined ? options.enabled : true,
    });

    const cachedData = queryClient.getQueryData<T>([key, language]);

    const hasInvalidateQuery = (key: string) => queryClient.invalidateQueries({ queryKey: [key] });

    return {
        innerData: innerData ?? null,
        cachedData: cachedData ?? null,
        dataLoading,
        dataError,
        hasInvalidateQuery,
    };
};

