import React from 'react'
import { TestInnerInterface } from '../../../api/types/examinners/testInner';
import { useDurationExam } from '../../../hooks/requests/helpers/useDurationExam';
import { isDurationType } from '../StartTestModal';
import { useTestResults } from '../../../hooks/requests/helpers/examInners/useTestResults';
import Loader from '../../../ui/Loader';

type Props = {
    data: TestInnerInterface;
    slug: string;
    testSlug: string;
}

const HeroTestInnerShowQuestions: React.FC<Props> = ({ data, slug, testSlug }) => {

    const { WritingDuration, isDuration } = useDurationExam();

    const { ResultsLoading, resultData, InvalidateResult } = useTestResults(slug, testSlug);
    const hasPercentage = resultData && Object.keys(resultData)?.length > 0 &&
        resultData?.results?.resultPercentage?.length > 0 ? resultData?.results?.resultPercentage : "";

    React.useEffect(() => {
        InvalidateResult("results_key");
    }, []);

    if (ResultsLoading) return <Loader />

    return (
        <section className='hero-test-inner'>
            <div className="left-content-inner">
                <div className="top-time-and-question-count">
                    <div className="time">
                        <img src="/time.svg" alt="time-icon" />
                        <span>{WritingDuration(isDuration as isDurationType)}</span>
                    </div>
                    <div className="question-count">
                        <img src="/question.svg" alt="question-icon" />
                        <span>Sual sayı: {data?.exam?.questions_count}</span>
                    </div>
                </div>
                <h1 className='data-main-title'>{data?.exam?.title}</h1>
            </div>
            <div className="right-content-inner-show-questions">
                <h3>{hasPercentage || ""}</h3>
                <p>Test nəticəsi</p>
            </div>
        </section>
    )
}

export default HeroTestInnerShowQuestions