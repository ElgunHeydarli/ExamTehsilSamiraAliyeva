import React from 'react'
import { FaAnglesRight } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ExamCategoriesInterface } from '../../../api/types/exams';
import Loader from '../../../ui/Loader';

interface Props {
    hasExamCategories: ExamCategoriesInterface[];
}

const Exams: React.FC<Props> = ({ hasExamCategories }) => {

    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    if (!hasExamCategories) return <Loader />

    return (
        <section className='exams'>
            <p>Kateqoriyalar</p>
            <div className="grid-exam-categories">
                {hasExamCategories?.map((exam: ExamCategoriesInterface) => (
                    <Link
                        to={`/imtahanlar/${newLang}/${exam.slug[newLang as keyof typeof exam.slug]}`}
                        key={exam?.id}
                        className='exam-category'
                    >
                        <div className="left-title">
                            <div className="icon">
                                <img src={exam?.image || ""} alt={exam?.title} />
                            </div>
                            <p>{exam?.title}</p>
                        </div>
                        <div className="right-icon">
                            <FaAnglesRight className='right' />
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default Exams