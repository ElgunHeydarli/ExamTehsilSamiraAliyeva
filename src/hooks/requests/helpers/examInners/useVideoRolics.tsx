import useGetRequest from "../../../../api/customRequest";
import { VideoRolicsResponse } from "../../../../api/types/examinners/videolessons";

export const useVideoRolics = (slug: string) => {

    const { innerData: VideoRolicsData, dataLoading: VideoRolicsLoading, hasInvalidateQuery: InvalidateVideoRolicData } =
        useGetRequest<VideoRolicsResponse>(`subcategory/${slug}/littleVideoRolics`, 'video_rolics_key', true);

    const hasVideoRolics = VideoRolicsData?.data && VideoRolicsData?.data?.length > 0 ? VideoRolicsData?.data : [];

    return {
        hasVideoRolics,
        VideoRolicsLoading,
        InvalidateVideoRolicData
    }
}