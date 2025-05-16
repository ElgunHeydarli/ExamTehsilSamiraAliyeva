// use news with pagination config

import React from "react";
import { useApi } from "../../api/useApi";
import { NewsDataInterface } from "../../api/types/news";

export const useNewsData = () => {
    const { instance } = useApi();

    const [news, setNews] = React.useState<NewsDataInterface[]>([]);
    const [isInitialLoading, setIsInitialLoading] = React.useState<boolean>(false);
    const [isLoadingMore, setIsLoadingMore] = React.useState<boolean>(false);
    const [lastPage, setLastPage] = React.useState<number>(1);

    const fetchNews = async (page: number) => {
        if (page === 1) {
            setIsInitialLoading(true);
        } else {
            setIsLoadingMore(true);
        }

        try {
            const res = await instance.get(`blog-and-news?page=${page}`);
            if (res.data) {
                setNews((prev) => page === 1 ? res.data.data : [...prev, ...res.data.data]);
                setLastPage(res.data?.meta?.last_page || 1);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setIsInitialLoading(false);
            setIsLoadingMore(false);
        }
    }

    return {
        fetchNews,
        news,
        lastPage,
        isInitialLoading,
        isLoadingMore,
    }
}
