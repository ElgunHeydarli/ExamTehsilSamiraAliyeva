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
    return (
        finded?.hasActiveSubscription ? (
            <section className='main-contents-wrapper'>
                <div className="content">
                    <Topic finded={finded} />
                </div>
                <div className="content">
                    <VideoLessons finded={finded} />
                </div>
                <div className="content">
                    <VideoRolics finded={finded} />
                </div>
                <div className="content">
                    <Tests finded={finded} />
                </div>
                <div className="content">
                    <InterviewPreparations finded={finded} />
                </div>
                <div className="content">
                    <EsseExample finded={finded} />
                </div>
                <div className="content">
                    <CriticalReadings finded={finded} />
                </div>
                <div className="content">
                    <QuestionsExam finded={finded} />
                </div>
            </section>
        ) : (
            <SubscribtionCard />
        )
    )
}

export default MainContents;