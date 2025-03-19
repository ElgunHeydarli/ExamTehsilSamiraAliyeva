import React from 'react'
import ExamCountInformation from '../../../ui/ExamCountInformation';

export interface UsersContain {
    id: number;
}

const HeroExams: React.FC = () => {
    return (
        <section className="hero-exams">
            <div className="left-hero-exams">
                <div className="top-information">
                    <div className="users">
                        <ExamCountInformation title='120+ istifadəçi' />
                        <div className="right">
                            <div className="icon-profile">
                                <img src="/category.svg" alt="" />
                            </div>
                            <p>5 Kateqoriya</p>
                        </div>
                    </div>
                </div>
                <div className="title-content">
                    <h1>İmtahanı seçin-biliyinizi sınayın!</h1>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to </p>
                </div>
            </div>
            <div className="right">
                <img src="/pic.svg" alt="picture" />
            </div>
        </section>
    )
}

export default HeroExams