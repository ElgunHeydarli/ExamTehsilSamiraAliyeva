import React from 'react'
import CountUp from 'react-countup'

interface StatisticsInterface {
    id: number;
    count: number;
    title: string;
}

interface Props {
    published_books_count: number;
    certificates_count: number;
    years_in_profession: number;
}

const Statistics: React.FC<Props> = ({ certificates_count, published_books_count, years_in_profession }) => {
    const StatisticsData: StatisticsInterface[] = [
        {
            id: 1,
            count: published_books_count || 0,
            title: "Nəşr olunmuş kitab",
        },
        {
            id: 2,
            count: certificates_count || 0,
            title: "Sertifikat",
        },
        {
            id: 3,
            count: years_in_profession || 0,
            title: "İl peşə fəaliyyəti",
        },
    ]

    return (
        <section className='statistics-wrapper'>
            <div className="statistics">
                {StatisticsData?.map((stat: StatisticsInterface) => (
                    <div key={stat?.id} className='statistic-item'>
                        <h3>
                            <CountUp
                                end={stat.count}
                                duration={48}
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