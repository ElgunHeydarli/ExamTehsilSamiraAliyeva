// check exam inner contents (subscribtions, hasvideo, hassubject and more):
import { ExamSubCategories } from "../../../api/types/exams";

export const useExamHelpers = () => {
    const getAvailableIcons = (category: ExamSubCategories) => {
        const iconMap = [
            { has: category.hasTopic, icon: category.topicIcon },
            { has: category.hasVideo, icon: category.videoIcon },
            { has: category.hasExam, icon: category.examIcon },
            { has: category.hasEssayExample, icon: category.essayExampleIcon },
            { has: category.hasInterviewPreparation, icon: category.interviewPreparationIcon },
            { has: category.hasCriticalReading, icon: category.criticalReadingIcon }
        ];

        return iconMap.filter(item => Boolean(item.has) && Boolean(item.icon)).map(item => item.icon);
    };

    return { getAvailableIcons }
}