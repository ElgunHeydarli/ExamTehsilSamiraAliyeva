// use gallery with pagination config

import React from "react";
import { useApi } from "../../api/useApi";
import { ServicesInterface } from "../../api/types/services";

export const useServicesData = () => {
    const { instance } = useApi();

    const [servicesData, setServicesData] = React.useState<ServicesInterface[]>([]);
    const [isInitialLoading, setIsInitialLoading] = React.useState<boolean>(false);
    const [isLoadingMore, setIsLoadingMore] = React.useState<boolean>(false);
    const [lastPage, setLastPage] = React.useState<number>(1);

    const fetchServices = async (page: number) => {
        if (page === 1) {
            setIsInitialLoading(true);
        } else {
            setIsLoadingMore(true);
        }

        try {
            const res = await instance.get(`services?page=${page}`);
            if (res.data) {
                setServicesData((prev) => page === 1 ? res.data.data : [...prev, ...res.data.data]);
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
        fetchServices,
        servicesData,
        lastPage,
        isInitialLoading,
        isLoadingMore,
    }
}
