import useGetRequest from "../../../../api/customRequest";
import { VideoLessonsInterface } from "../../../../api/types/examinners/videolessons";

export const useVideoLessons = (slug: string) => {

    const { innerData: VideoLessonsData, dataLoading: VideoLessonsLoading, hasInvalidateQuery: InvalidateVideoLessons } =
        useGetRequest<VideoLessonsInterface[]>(`subcategory/${slug}/video`, 'video_lessons_key', true);

    const hasVideoLessons = VideoLessonsData && VideoLessonsData?.length > 0 ? VideoLessonsData : [];

    return {
        hasVideoLessons,
        VideoLessonsLoading,
        InvalidateVideoLessons
    }
}