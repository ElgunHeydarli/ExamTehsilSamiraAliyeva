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

export const useEsseExample = (slug: string) => {
    const {
        innerData: EsseData,
        dataLoading: EsseDataLoading,
        hasInvalidateQuery: InvalidateEsseData
    } = useGetRequest<any>(
        `subcategory/${slug}/essayExamples`,
        'esse_example_key',
        true
    );

    const videos = React.useMemo(() => {
        return EsseData && EsseData?.length > 0 && EsseData?.find((item: any) => {
            return item?.type === 1;
        })?.items || [];
    }, [EsseData]);

    const files: FilesTypeIntPrep = React.useMemo(() => {
        return EsseData && EsseData?.length > 0 &&
            EsseData?.find((item: any) => item?.type === 2)?.items[0] || [];
    }, [EsseData]);


    return {
        EsseDataLoading,
        InvalidateEsseData,
        videos,
        EsseData,
        files
    };
};
