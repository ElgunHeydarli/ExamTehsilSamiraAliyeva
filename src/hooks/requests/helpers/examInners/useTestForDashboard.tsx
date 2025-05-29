import useGetRequest from "../../../../api/customRequest";
import { ResultsForDashboard } from "../../../../api/types/examinners/test_results";

export const useTestForDashboard = () => {
    // For Dashboard
    const {
        innerData: dashboardTestResults,
        dataLoading: DTResultLoading,
        hasInvalidateQuery: DTResultInvalidate
    } = useGetRequest<{ data: ResultsForDashboard[] }>(`user/exam-results`, "dt_test_results_key", true);

    const hasResults = dashboardTestResults?.data && dashboardTestResults?.data?.length > 0 ? dashboardTestResults?.data : []; 

    return {
        DTResultInvalidate,
        DTResultLoading,
        hasResults
    }
}
