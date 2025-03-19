import React from 'react'
import { ExamData, ExamInterface } from '../../../config/ExamsTypes'
import { FaAnglesRight } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Exams: React.FC = () => {

    const newLang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    return (
        <section className='exams'>
            <p>Kateqoriyalar</p>
            <div className="grid-exam-categories">
                {ExamData?.map((exam: ExamInterface) => (
                    <Link to={`/imtahanlar/${newLang}/${exam.slug[newLang as keyof typeof exam.slug]}`} key={exam?.id} className='exam-category'>
                        <div className="left-title">
                            <div className="icon">
                                <img src={exam?.icon} alt={exam?.title} />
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