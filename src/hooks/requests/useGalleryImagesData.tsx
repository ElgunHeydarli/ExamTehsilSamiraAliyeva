// use gallery with pagination config

import React from "react";
import { useApi } from "../../api/useApi";
import { GalleryImagesInterface } from "../../api/types/gallery";

export const useGalleryImagesData = () => {
    const { instance } = useApi();

    const [imagesData, setImagesData] = React.useState<GalleryImagesInterface[]>([]);
    const [isInitialLoading, setIsInitialLoading] = React.useState<boolean>(false);
    const [isLoadingMore, setIsLoadingMore] = React.useState<boolean>(false);
    const [lastPage, setLastPage] = React.useState<number>(1);

    const fetchImages = async (page: number) => {
        if (page === 1) {
            setIsInitialLoading(true);
        } else {
            setIsLoadingMore(true);
        }

        try {
            const res = await instance.get(`gallery-photos?page=${page}`);
            if (res.data) {
                setImagesData((prev) => page === 1 ? res.data.data : [...prev, ...res.data.data]);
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
        fetchImages,
        imagesData,
        lastPage,
        isInitialLoading,
        isLoadingMore,
    }
}
