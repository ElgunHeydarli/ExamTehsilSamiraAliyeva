import React from 'react'
import "../../../styles/page/start_test.scss"
import HeroTestInner from './HeroTestInner';
import Questions from './Questions';

export type QuestionTypes = "aciq_tipli" | "normal";

export interface QuestionOptions {
    id: number;
    option: string;
    optionRealAnswer: boolean | string;
}

export interface Question {
    id: number;
    question: string;
    type: QuestionTypes;
    options: QuestionOptions[];
}

export interface TestInterface {
    id: number;
    time: string;
    questionCount: string;
    testMainTitle: string;
    questions: Question[];
}

export const TestQuestionsData: TestInterface = {
    id: 1,
    testMainTitle: "Məktəbəqədər təhsil üzrə işə qəbul test imtahanı",
    time: "1 saat 15 dəqiqə",
    questionCount: "15",
    questions: [
        {
            id: 1,
            type: "normal",
            question: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever ?",
            options: [
                {
                    id: 1,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: true,
                },
                {
                    id: 2,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
                {
                    id: 3,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
                {
                    id: 4,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
                {
                    id: 5,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
            ]
        },
        {
            id: 2,
            type: "normal",
            question: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever ?",
            options: [
                {
                    id: 1,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
                {
                    id: 2,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
                {
                    id: 3,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: true,
                },
                {
                    id: 4,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
                {
                    id: 5,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
            ]
        },
        {
            id: 3,
            type: "normal",
            question: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever ?",
            options: [
                {
                    id: 1,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
                {
                    id: 2,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
                {
                    id: 3,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: true,
                },
                {
                    id: 4,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
                {
                    id: 5,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
            ]
        },
        {
            id: 4,
            type: "normal",
            question: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever ?",
            options: [
                {
                    id: 1,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
                {
                    id: 2,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: true,
                },
                {
                    id: 3,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
                {
                    id: 4,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
                {
                    id: 5,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
            ]
        },
        {
            id: 5,
            type: "aciq_tipli",
            question: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever ?",
            options: [
                {
                    id: 1,
                    option: "Lorem Ipsum is simply dummy text of the printing and ",
                    optionRealAnswer: false,
                },
            ]
        },
    ]
}

const TestInner: React.FC = () => {
    return (
        <main className='test-inner-wrapper'>
            <div className="test-inner">
                <HeroTestInner data={TestQuestionsData as TestInterface} />
                <Questions data={TestQuestionsData as TestInterface} />
            </div>
        </main>
    )
}

export default TestInner