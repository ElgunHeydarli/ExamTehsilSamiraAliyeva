import React from "react";
import useGetRequest from "../../../../api/customRequest";
import { TestInnerInterface } from "../../../../api/types/examinners/testInner";
import { TestsDataInterface } from "../../../../api/types/examinners/tests";
import { useApi } from "../../../../api/useApi";
import { useToastMessage } from "../../../useToastMessages";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export type LoadingTestType = "start" | "end" | "";

export interface EndTestData {
    question_id: number;
    answer_id?: number;
    answer_text?: string;
}

export const useTests = (slug: string, testSlug?: string) => {

    const navigate = useNavigate();
    const { instance } = useApi();
    const { showError, showServerSuccessMsg, showServerErrorMsg } = useToastMessage();
    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const { innerData: TestsData, dataLoading: TestsLoading, hasInvalidateQuery: InvalidateTests } =
        useGetRequest<TestsDataInterface[]>(`subcategory/${slug}/tests`, 'tests_maincontent_key', true);

    const hasTestsData = TestsData && TestsData?.length > 0 ? TestsData : [];

    // test inner data (questions, answers, titles and more)
    const { innerData: TestInnerData, dataLoading: TestInnerLoading, hasInvalidateQuery: InvalidateTestsInner } =
        useGetRequest<TestInnerInterface>(`subcategory/${slug}/exams/${testSlug}`, 'tests_inner_key', true);

    const hasTestInner = TestInnerData && Object.keys(TestInnerData)?.length > 0 ? TestInnerData : null;

    // start test
    const [loadingTest, setLoadingTest] = React.useState<LoadingTestType>("");
    const StartTest = async (altSlug: string, testSlug: string) => {
        setLoadingTest("start");
        try {
            const url = `subcategory/${altSlug}/exams/${testSlug}/start`;
            const res = await instance.post(url);

            if (res.data) {
                showServerSuccessMsg(res.data?.message);
                navigate(`/imtahanlar/kateqoriyalar/${lang}/${altSlug}/teste-basla/${testSlug}/suallar`);
            } else {
                console.log(res.status);
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const err = error?.response?.data;
                if (err.message) {
                    showServerErrorMsg(err.message);
                } else {
                    showError();
                }
            } else {
                showError();
                console.log(error);
            }
        } finally {
            setLoadingTest("");
        }
    }

    // end test 
    const EndTest = async (altSlug: string, testSlug: string, endTestData: EndTestData[]) => {
        setLoadingTest("end");
        try {
            const url = `subcategory/${altSlug}/exams/${testSlug}`;
            const res = await instance.post(url, { questions: endTestData });

            if (res.data) {
                showServerSuccessMsg(res.data?.message);
                navigate(`/imtahanlar/kateqoriyalar/${lang}/${altSlug}/teste-basla/${testSlug}/suallar/neticeler`);
            } else {
                console.log(res.status);
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                const err = error?.response?.data;
                if (err.message) {
                    showServerErrorMsg(err.message);
                } else {
                    showError();
                }
            } else {
                showError();
                console.log(error);
            }
        } finally {
            setLoadingTest("");
        }
    }

    return {
        hasTestsData,
        TestsLoading,
        InvalidateTests,
        InvalidateTestsInner,
        hasTestInner,
        TestInnerLoading,
        StartTest,
        EndTest,
        loadingTest,
    }
}