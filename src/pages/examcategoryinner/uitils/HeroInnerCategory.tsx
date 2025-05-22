import React from 'react'
import { ExamSubCategories } from '../../../api/types/exams';

type Props = {
    finded: ExamSubCategories;
}

const HeroInnerCategory: React.FC<Props> = ({ finded }) => {
    return (
        <section style={{ display: finded?.hasActiveSubscription ? "flex" : "none" }} className='hero-exam-category-inner-page'>
            <div className="premium-flag">
                <img src="/stars.svg" alt="Hand Stars" />
                <h6>{3} aylıq premium paket</h6>
            </div>
            <div className="inners-category">
                {/* {finded?.inners?.map((inner: Inners) => (
                    <div key={inner?.id} className='item-subject'>
                        <div className="icon-subject" style={{ backgroundColor: inner?.iconColor || "#000" }}>
                            <img src={inner?.icon} alt={inner?.name} />
                        </div>
                        <p>{inner?.name}</p>
                    </div>
                ))} */}
                saaalam
            </div>
            <div className="title-content-hero">
                <h1 className='titlemain'>{finded?.title}</h1>
            </div>
        </section>
    )
}

export default HeroInnerCategory