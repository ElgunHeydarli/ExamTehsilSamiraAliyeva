import useGetRequest from "../../api/customRequest";
import { PacketsResponseInterface } from "../../api/types/packets";

export const usePackets = (forPacketsSlug?: string) => {
    const isValidSlug = typeof forPacketsSlug === 'string' && forPacketsSlug.trim() !== '';

    const { innerData: PacketsData, dataLoading: PacketsDataLoading, hasInvalidateQuery: PacketsInvalidateQuery } =
        useGetRequest<PacketsResponseInterface>(`subcategory/${isValidSlug ? forPacketsSlug : ""}/packets`, 'packets_key');

    const hasPackets = PacketsData && PacketsData?.data && PacketsData?.data?.length > 0 ? PacketsData?.data : [];

    return { hasPackets, PacketsDataLoading, PacketsInvalidateQuery }
}