import React from "react";
import useGetRequest from "../../../../api/customRequest";

export interface FilesInner {
    id: number;
    file_url: string;
    title: string;
}

export interface FilesTypeIntPrep {
    id: number;
    title: string;
    files: FilesInner[];
}

export interface VideoFileType {
    thumbnail: string, id: number, video_url: string, title: string, date: string
}

export const useCriticalReadings = (slug: string) => {
    const {
        innerData: CriticalReadingsData,
        dataLoading: CriticalReadingsLoading,
        hasInvalidateQuery: InvalidateCriticalReadingsData
    } = useGetRequest<any>(
        `subcategory/${slug}/criticalReadings`,
        'critical_readings_key',
        true
    );

    const videos = React.useMemo(() => {
        return CriticalReadingsData && CriticalReadingsData?.length > 0 && CriticalReadingsData?.find((item: any) => {
            return item?.type === 1;
        })?.items || [];
    }, [CriticalReadingsData]);

    const files: FilesTypeIntPrep = React.useMemo(() => {
        return CriticalReadingsData && CriticalReadingsData?.length > 0 &&
            CriticalReadingsData?.find((item: any) => item?.type === 2)?.items[0] || [];
    }, [CriticalReadingsData]);


    return {
        CriticalReadingsLoading,
        InvalidateCriticalReadingsData,
        videos,
        CriticalReadingsData,
        files
    };
};
