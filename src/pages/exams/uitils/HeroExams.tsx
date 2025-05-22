import React from 'react'
import ExamCountInformation from '../../../ui/ExamCountInformation';
import { ExamBannerInterface } from '../../../api/types/exams';
import DOMPurify from "dompurify"
import Loader from '../../../ui/Loader';

export interface UsersContain {
    id: number;
}

interface Props {
    hasExamBanner: ExamBannerInterface | null;
}

const HeroExams: React.FC<Props> = ({ hasExamBanner }) => {

    if (!hasExamBanner) return <Loader />

    return (
        <section className="hero-exams">
            <div className="left-hero-exams">
                <div className="top-information">
                    <div className="users">
                        <ExamCountInformation title={`${hasExamBanner?.subscriptionsCount} istifadəçi`} />
                        <div className="right">
                            <div className="icon-profile">
                                <img src="/category.svg" alt="" />
                            </div>
                            <p>{hasExamBanner?.categoryCount} Kateqoriya</p>
                        </div>
                    </div>
                </div>
                <div className="title-content">
                    <h1>{hasExamBanner?.title}</h1>
                    <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(hasExamBanner?.description) || "" }} />
                </div>
            </div>
            <div className="right">
                <img src={hasExamBanner?.image || ""} alt="picture" />
            </div>
        </section>
    )
}

export default HeroExams