import React from 'react'
import CountUp from 'react-countup'

export interface StatisticsInterface {
    id: number;
    count: number;
    title: string;
}

export const StatisticsData: StatisticsInterface[] = [
    {
        id: 1,
        count: 12,
        title: "Nəşr olunmuş kitab",
    },
    {
        id: 2,
        count: 20,
        title: "Sertifikat",
    },
    {
        id: 3,
        count: 20,
        title: "İl peşə fəaliyyəti",
    },
]

const Statistics: React.FC = () => {
    return (
        <section className='statistics-wrapper'>
            <div className="statistics">
                {StatisticsData?.map((stat: StatisticsInterface) => (
                    <div key={stat?.id} className='statistic-item'>
                        <h3>
                            <CountUp
                                end={stat.count}
                                duration={12}
                                suffix="+"
                            />
                        </h3>
                        <p>{stat?.title}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Statistics