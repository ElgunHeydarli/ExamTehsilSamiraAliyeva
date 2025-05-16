// use lessons with pagination config

import React from "react";
import { useApi } from "../../api/useApi";
import { LessonsAllInterface } from "../../api/types/lessons_all";

export const useLessonsData = () => {
    const { instance } = useApi();

    const [lessons, setLessonsData] = React.useState<LessonsAllInterface[]>([]);
    const [isInitialLoading, setIsInitialLoading] = React.useState<boolean>(false);
    const [isLoadingMore, setIsLoadingMore] = React.useState<boolean>(false);
    const [lastPage, setLastPage] = React.useState<number>(1);

    const fetchLessons = async (page: number) => {
        if (page === 1) {
            setIsInitialLoading(true);
        } else {
            setIsLoadingMore(true);
        }

        try {
            const res = await instance.get(`textbooks?page=${page}`);
            if (res.data) {
                setLessonsData((prev) => page === 1 ? res.data.data : [...prev, ...res.data.data]);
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
        fetchLessons,
        lessons,
        lastPage,
        isInitialLoading,
        isLoadingMore,
    }
}
