import useGetRequest from "../../../../api/customRequest";
import { QuestionExam } from "../../../../api/types/examinners/question_exam";

export const useQuestionExam = (slug: string) => {
    const {
        innerData: QuestionsExam,
        dataLoading: QuestionsExamLoading,
        hasInvalidateQuery: InvalidateQuestionsExamData
    } = useGetRequest<{ data: QuestionExam[] }>(
        `subcategory/${slug}/pastExamQuestions`,
        'past_exam_question_key',
        true
    );

    const hasQuestionExam = QuestionsExam?.data &&
        QuestionsExam?.data?.length > 0 ? QuestionsExam?.data : [];

    return {
        hasQuestionExam,
        QuestionsExamLoading,
        InvalidateQuestionsExamData,
    }
}