import { ResultsForComparison, ResultsInterface } from "../../../../api/types/examinners/test_results";
import useGetRequest from "../../../../api/customRequest";

export const useTestResults = (slug: string, testSlug: string) => {

    // Route for /neticeler/suallara-bax (Suallara bax);
    const {
        innerData: showingData,
        dataLoading: ShowingResultsLoading,
        hasInvalidateQuery: ShowingResultsInvalidate
    } = useGetRequest<ResultsForComparison>(`subcategory/${slug}/exams/${testSlug}/results`, "showing_results_key", true);

    // Route for /neticeler (Imtahani bitir > button);
    const {
        innerData: resultData,
        dataLoading: ResultsLoading,
        hasInvalidateQuery: InvalidateResult
    } = useGetRequest<ResultsInterface>(`subcategory/${slug}/exams/${testSlug}/card`, "results_key", true);

    return {
        ShowingResultsLoading,
        ResultsLoading,
        InvalidateResult,
        resultData,
        showingData,
        ShowingResultsInvalidate
    }
}