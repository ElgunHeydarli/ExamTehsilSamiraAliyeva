import React from 'react'
import ButtonComponent from '../../../ui/ButtonComponent'
import { ExamBannerInterface } from '../../../api/types/exams'
import Loader from '../../../ui/Loader';

interface Props {
    hasExamBanner: ExamBannerInterface | null;
}

const ExamBottomSection: React.FC<Props> = ({ hasExamBanner }) => {

    if (!hasExamBanner) return <Loader />

    return (
        <section className='exam-bottom-section'>
            <div className="left-title-content">
                <h2>{hasExamBanner?.exam_online_title}</h2>
                <div className="buttons-content">
                    <ButtonComponent
                        style={{ backgroundColor: "#FFFFFF" }}
                        pStyle={{ color: "#407DF2" }}
                        href='/qeydiyyat'
                        title='Qeydiyyat'
                    />
                    <ButtonComponent
                        style={{ border: "1px solid #FFFFFF" }}
                        pStyle={{ color: "#FFFFFF" }}
                        href='/daxil-ol'
                        title='Daxil ol'
                    />
                </div>
            </div>
            <img src={hasExamBanner?.exam_online_image && hasExamBanner?.exam_online_image?.length > 0 ? hasExamBanner?.exam_online_image : "/low.svg"} alt="lowerpicture" />
        </section>
    )
}

export default ExamBottomSection