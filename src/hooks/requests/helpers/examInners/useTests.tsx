import useGetRequest from "../../../../api/customRequest";
import { TestsDataInterface } from "../../../../api/types/examinners/tests";

export const useTests = (slug: string) => {

    const { innerData: TestsData, dataLoading: TestsLoading, hasInvalidateQuery: InvalidateTests } =
        useGetRequest<TestsDataInterface[]>(`subcategory/${slug}/tests`, 'tests_maincontent_key', true);

    const hasTestsData = TestsData && TestsData?.length > 0 ? TestsData : [];

    return {
        hasTestsData,
        TestsLoading,
        InvalidateTests,
    }
}