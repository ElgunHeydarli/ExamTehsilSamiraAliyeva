import useGetRequest from "../../api/customRequest";
import { SubscribeResponseInterface } from "../../api/types/subscribtions";

export const useSubscribtions = () => {

    const { innerData: SubscribtionsData, dataLoading: SubscribtionsDataLoading } =
        useGetRequest<SubscribeResponseInterface>("user/subscriptions", "subs_key");

    const hasSubscribtions = SubscribtionsData?.data &&
        SubscribtionsData?.data?.length > 0 ? SubscribtionsData?.data : [];


    return { hasSubscribtions, SubscribtionsDataLoading }
}