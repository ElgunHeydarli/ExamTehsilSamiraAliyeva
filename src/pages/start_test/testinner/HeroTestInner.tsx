import React from 'react'
import TestTimeCounter from '../ui/TestTimeCounter';
import { TestInnerInterface } from '../../../api/types/examinners/testInner';
import { formatSecondsToReadableTime } from './ConvertDuration';

type Props = {
    data: TestInnerInterface;
}

const HeroTestInner: React.FC<Props> = ({ data }) => {

    const isDuration = localStorage.getItem("isDuration");

    const [temporary, setTemporary] = React.useState<boolean>(false);

    React.useEffect(() => {
        if (isDuration === "indefinitely") {
            setTemporary(false);
        } else if (isDuration === "temporary") {
            setTemporary(true);
        } else {
            setTemporary(true);
        }
    }, [isDuration]);

    const TemporaryHero = () => {
        return (
            <section className='hero-test-inner'>
                <div className="left-content-inner">
                    <div className="top-time-and-question-count">
                        <div className="time">
                            <img src="/time.svg" alt="time-icon" />
                            <span>Müddətli - {formatSecondsToReadableTime(data?.exam?.duration)}</span>
                        </div>
                        <div className="question-count">
                            <img src="/question.svg" alt="question-icon" />
                            <span>Sual sayı: {data?.exam?.questions_count}</span>
                        </div>
                    </div>
                    <h1 className='data-main-title'>{data?.exam?.title}</h1>
                </div>
                <TestTimeCounter
                    time={formatSecondsToReadableTime(data?.exam?.duration)}
                    testId={data?.exam?.id}
                />
            </section>
        )
    }

    const IndefinitelyHero = () => {
        return (
            <section className='hero-test-inner'>
                <div className="left-content-inner">
                    <div className="top-time-and-question-count">
                        <div className="time">
                            <img src="/time.svg" alt="time-icon" />
                            <span>Müddətsiz</span>
                        </div>
                        <div className="question-count">
                            <img src="/question.svg" alt="question-icon" />
                            <span>Sual sayı: {data?.exam?.questions_count}</span>
                        </div>
                    </div>
                    <h1 className='data-main-title'>{data?.exam?.title}</h1>
                </div>
            </section>
        )
    }

    return temporary ? <TemporaryHero /> : <IndefinitelyHero />
}

export default HeroTestInner