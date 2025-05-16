// use announcements with pagination config

import React from "react";
import { useApi } from "../../api/useApi";
import { AnnouncementsInterface } from "../../api/types/announcements";

export const useAnnouncementsData = () => {
    const { instance } = useApi();

    const [ann, setAnn] = React.useState<AnnouncementsInterface[]>([]);
    const [isInitialLoading, setIsInitialLoading] = React.useState<boolean>(false);
    const [isLoadingMore, setIsLoadingMore] = React.useState<boolean>(false);
    const [lastPage, setLastPage] = React.useState<number>(1);

    const fetchAnnouncements = async (page: number) => {
        if (page === 1) {
            setIsInitialLoading(true);
        } else {
            setIsLoadingMore(true);
        }

        try {
            const res = await instance.get(`advertisements?page=${page}`);
            if (res.data) {
                setAnn((prev) => page === 1 ? res.data.data : [...prev, ...res.data.data]);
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
        fetchAnnouncements,
        ann,
        lastPage,
        isInitialLoading,
        isLoadingMore,
    }
}
