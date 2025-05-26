import React from 'react'
import { ExamSubCategories } from '../../../../api/types/exams'
import { useSelector } from 'react-redux';
import ButtonComponent from '../../../../ui/ButtonComponent';
import { useQuestionExam } from '../../../../hooks/requests/helpers/examInners/useQuestionExam';
import Loader from '../../../../ui/Loader';
import { QuestionExam, QuestionExamFiles } from '../../../../api/types/examinners/question_exam';

interface Props {
    finded: ExamSubCategories;
}

const QuestionsExam: React.FC<Props> = ({ finded }) => {

    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);
    const {
        InvalidateQuestionsExamData,
        QuestionsExamLoading,
        hasQuestionExam,
    } = useQuestionExam(finded?.slug[lang as keyof typeof finded.slug]);

    React.useEffect(() => {
        InvalidateQuestionsExamData("past_exam_question_key");
    }, []);

    if (QuestionsExamLoading) return <Loader />

    return (
        <section className='QuestionsExam'>
            <h2>Əvvəlki illərdə imtahana düşən suallar</h2>
            <div className="content-grid">
                {hasQuestionExam?.map((data: QuestionExam) => (
                    <div key={data?.id} className="content">
                        <div className="title-content">
                            <h3>{data?.title}</h3>
                            <p>{data?.subtitle}</p>
                        </div>
                        <div className="files">
                            {data?.files && data?.files?.length > 0 ? (
                                data?.files?.map((file: QuestionExamFiles) => (
                                    <div className="file" key={file?.id}>
                                        <article className="left-descript">
                                            <div className="icon">
                                                <img src="/fileicon.svg" alt={file?.title} />
                                            </div>
                                            <h4>{file?.title}</h4>
                                        </article>
                                        <ButtonComponent
                                            title="Bax"
                                            icon="/eye.svg"
                                            class_name="show-file"
                                            target="_blank"
                                            href={file?.filePath}
                                        />
                                    </div>
                                ))
                            ) : null}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default QuestionsExam
