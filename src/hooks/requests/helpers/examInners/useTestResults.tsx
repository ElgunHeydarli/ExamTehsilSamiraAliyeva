import React from "react";
import { useApi } from "../../../../api/useApi";
import { ResultsInterface } from "../../../../api/types/examinners/test_results";

export const useTestResults = (slug: string, testSlug: string) => {

    const { instance } = useApi();

    // Route for /neticeler/suallara-bax (Suallara bax);
    const handleShowExamResults = async () => {
        try {
            const res = await instance?.get(`subcategory/${slug}/exams/${testSlug}/results`);
            if (res.data) {
                console.log(res.data, 'test neticeleri suallara bax');
            } else {
                console.log(res.status);
            }
        } catch (error) {
            console.log(error);
        }
    }

    // Route for /neticeler (Imtahani bitir > button);
    const [resultData, setResultData] = React.useState<ResultsInterface>();
    const handleGetExamResults = async () => {
        try {
            const res = await instance?.get(`subcategory/${slug}/exams/${testSlug}/card`);
            if (res.data) {
                console.log(res.data, 'test neticeleri neticeler sehifesi');
                setResultData(res.data);
            } else {
                console.log(res.status);
            }
        } catch (error) {
            console.log(error);
        }
    }

    return {
        handleGetExamResults,
        handleShowExamResults,
        resultData,
    }
}