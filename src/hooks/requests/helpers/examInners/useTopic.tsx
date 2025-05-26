import useGetRequest from "../../../../api/customRequest";
import { TopicResponse } from "../../../../api/types/examinners/topic";

export const useTopic = (slug: string) => {

    const { innerData: TopicData, dataLoading: TopicLoading } =
        useGetRequest<TopicResponse>(`subcategory/${slug}/topic`, 'topic_key', true);

    const hasTopicData = TopicData?.data && Object.keys(TopicData?.data)?.length > 0 ?
        TopicData?.data : null;

    return {
        hasTopicData,
        TopicLoading,
    }
}