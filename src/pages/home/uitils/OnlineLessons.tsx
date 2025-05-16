import React from 'react'
import TitleComponent from '../../../ui/TitleComponent'
import ButtonComponent from '../../../ui/ButtonComponent';
import useGetRequest from '../../../api/customRequest';
import { LessonsDataInterface, LessonsResponseInterface } from '../../../api/types/lessons';

export interface OnlineLessonInterface {
    id: number;
    title: string;
    description: string;
}

export const OnlineLessonsData: OnlineLessonInterface[] = [
    {
        id: 1,
        title: "Onlayn dərsin adı",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore and typesetting industry. Lore and typesetting industry. Lorev and typesetting industry. Lore",
    },
    {
        id: 2,
        title: "Onlayn dərsin adı",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore and typesetting industry. Lore and typesetting industry. Lorev and typesetting industry. Lore",
    },
    {
        id: 3,
        title: "Onlayn dərsin adı",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lore and typesetting industry. Lore and typesetting industry. Lorev and typesetting industry. Lore",
    },
]

const OnlineLessons: React.FC = () => {

    const { innerData } = useGetRequest<LessonsResponseInterface>('free-online-lessons', 'lessons_data_key');
    const hasData = innerData && innerData?.data && innerData?.data?.length > 0 ? innerData?.data : [];

    return (
        <section className='online-lessons-wrapper'>
            <div className="online-lessons">
                <TitleComponent customStyle={{ width: "100%", textAlign: "center" }} title="Ödənişsiz onlayn dərslər" />
                <div className="lessons-grid">
                    {hasData?.map((data: LessonsDataInterface) => (
                        <div key={data?.id} className='lesson-item'>
                            <div className="left">
                                <div className="icon">
                                    <img src="/lesson.svg" alt="" />
                                </div>
                                <div className="text">
                                    <h2>{data?.title}</h2>
                                    <p>{data?.subtitle}</p>
                                </div>
                            </div>
                            <ButtonComponent
                                pStyle={{ fontSize: "13px", textWrap: "nowrap" }}
                                title='Dərslərə qatıl'
                                icon='/btnicon.svg'
                                isButton={false}
                                href={data?.url || ""}
                                target='_blank'
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default OnlineLessons