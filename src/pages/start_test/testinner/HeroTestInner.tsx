import React from 'react'
import { TestInterface } from './TestInner'
import TestTimeCounter from '../ui/TestTimeCounter';

type Props = {
    data: TestInterface;
}

const HeroTestInner: React.FC<Props> = ({ data }) => {
    return (
        <section className='hero-test-inner'>
            <div className="left-content-inner">
                <div className="top-time-and-question-count">
                    <div className="time">
                        <img src="/time.svg" alt="time-icon" />
                        <span>Müddətli - {data?.time}</span>
                    </div>
                    <div className="question-count">
                        <img src="/question.svg" alt="question-icon" />
                        <span>Sual sayı: {data?.questionCount}</span>
                    </div>
                </div>
                <h1 className='data-main-title'>{data?.testMainTitle}</h1>
            </div>
            <TestTimeCounter time={data?.time} />
        </section>
    )
}

export default HeroTestInner