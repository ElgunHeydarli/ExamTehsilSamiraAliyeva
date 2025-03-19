import React from 'react'
import "../../styles/page/exams.scss"
import HeroExams from './uitils/HeroExams'
import Exams from './uitils/Exams'
import ExamBottomSection from './uitils/ExamBottomSection'

const ExamsPage:React.FC = () => {
  return (
    <div className="exams-page-wrapper">
        <div className="exams-page">
            <HeroExams />
            <Exams />
            <ExamBottomSection />
        </div>
    </div>
  )
}

export default ExamsPage