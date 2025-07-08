import React from 'react'
import "../../styles/page/exams.scss"
import HeroExams from './uitils/HeroExams'
import Exams from './uitils/Exams'
import ExamBottomSection from './uitils/ExamBottomSection'
import { useExams } from '../../hooks/requests/useExams'
import Loader from '../../ui/Loader'
import { Helmet } from 'react-helmet-async'

const ExamsPage: React.FC = () => {

  const {
    ExamCategoriesLoading,
    hasExamBanner,
    ExamBannerLoading,
    hasExamCategories,
  } = useExams();

  if (ExamCategoriesLoading || ExamBannerLoading) return <Loader />

  return (
    <div className="exams-page-wrapper">
      <Helmet>
        <title>{hasExamBanner?.title ?? ""}</title>
        <meta name='description' content={hasExamBanner?.seo_description ?? ""} />
      </Helmet>
      <div className="exams-page">
        <HeroExams hasExamBanner={hasExamBanner} />
        <Exams hasExamCategories={hasExamCategories} />
        <ExamBottomSection hasExamBanner={hasExamBanner} />
      </div>
    </div>
  )
}

export default ExamsPage