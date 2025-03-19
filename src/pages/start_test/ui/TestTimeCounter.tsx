import React from 'react'

type Props = {
    time: string;
}

const TestTimeCounter: React.FC<Props> = ({ time }) => {
    return (
        <section className='test-time-counter-ui time-is-started'>
            <p className='time-title'>{time}</p>
        </section>
    )
}

export default TestTimeCounter