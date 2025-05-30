import React from 'react'
import SubscribtionCard from './SubscribtionCard';
import { ExamSubCategories } from '../../../api/types/exams';
import Topic from './mainContentUitils/Topic';
import VideoLessons from './mainContentUitils/VideoLessons';
import VideoRolics from './mainContentUitils/VideoRolics';
import Tests from './mainContentUitils/Tests';
import InterviewPreparations from './mainContentUitils/InterviewPreparations';
import EsseExample from './mainContentUitils/EsseExample';
import CriticalReadings from './mainContentUitils/CriticalReadings';
import QuestionsExam from './mainContentUitils/QuestionsExam';

type Props = {
    finded: ExamSubCategories;
}

const MainContents: React.FC<Props> = ({ finded }) => {

    const contentComponents = [
        { key: 'hasTopic', component: Topic },
        { key: 'hasVideo', component: VideoLessons },
        { key: 'hasExam', component: Tests },
        { key: 'hasEssayExample', component: EsseExample },
        { key: 'hasInterviewPreparation', component: InterviewPreparations },
        { key: 'hasCriticalReading', component: CriticalReadings },
        { key: 'hasVideo', component: VideoRolics },
        { key: 'hasExam', component: QuestionsExam } 
    ];

    return finded?.hasActiveSubscription ? (
        <section className="main-contents-wrapper">
            {contentComponents.map(({ key, component: Component }, index) => {
                const show = finded[key as keyof ExamSubCategories];
                return show ? (
                    <div key={index} className="content">
                        <Component finded={finded} />
                    </div>
                ) : null;
            })}
        </section>
    ) : (
        <SubscribtionCard />
    );

}

export default MainContents;