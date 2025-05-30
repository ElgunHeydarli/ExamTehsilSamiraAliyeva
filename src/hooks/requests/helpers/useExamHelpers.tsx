// check exam inner contents (subscribtions, hasvideo, hassubject and more):
import { ExamSubCategories } from "../../../api/types/exams";

export const useExamHelpers = () => {
    const getAvailableIcons = (category: ExamSubCategories) => {
        const iconMap = [
            { has: category.hasTopic, icon: category.topicIcon, title: "Mövzu" },
            { has: category.hasVideo, icon: category.videoIcon, title: "Video" },
            { has: category.hasExam, icon: category.examIcon, title: "İmtahan" },
            { has: category.hasEssayExample, icon: category.essayExampleIcon, title: "Esse nümunəsi" },
            { has: category.hasInterviewPreparation, icon: category.interviewPreparationIcon, title: "Müsahibə hazırlığı" },
            { has: category.hasCriticalReading, icon: category.criticalReadingIcon, title: "Tənqidi oxu" }
        ];

        return iconMap
            .filter(item => Boolean(item.has) && Boolean(item.icon))
            .map(item => ({ icon: item.icon, title: item.title }));
    };

    return { getAvailableIcons };
};
