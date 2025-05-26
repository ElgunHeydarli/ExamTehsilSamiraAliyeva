import React from 'react'
import { ExamSubCategories } from '../../../../api/types/exams';
import { useTopic } from '../../../../hooks/requests/helpers/examInners/useTopic';
import { useSelector } from 'react-redux';
import Loader from '../../../../ui/Loader';
import { TopicItemsInnerFiles, TopicItemsInnerInterface, TopicItemsInterface } from '../../../../api/types/examinners/topic';
import DOMPurify from "dompurify";
import ButtonComponent from '../../../../ui/ButtonComponent';

interface Props {
  finded: ExamSubCategories;
}

const Topic: React.FC<Props> = ({ finded }) => {

  const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

  const { hasTopicData, TopicLoading } = useTopic(finded?.slug[lang as keyof typeof finded.slug]);
  const topicItems = hasTopicData?.topic_items || [];

  // State for content-based active category tracking
  const [activeType, setActiveType] = React.useState<number | null>(null);

  // get clicked category content
  const topicItemsInner = topicItems.find((item: TopicItemsInterface) => item.type === activeType)?.items || [];

  React.useEffect(() => {
    if (hasTopicData && hasTopicData.topic_items && hasTopicData.topic_items?.length > 0 && activeType === null) {
      setActiveType(hasTopicData.topic_items[0].type);
    }
  }, [hasTopicData, activeType]);

  if (!finded || TopicLoading) return <Loader />

  return (
    <section className='topic'>
      {hasTopicData && (
        <div className="top-title-main">
          <h2 className='content-name'>Mövzu</h2>
          <div className="right-category">
            {topicItems.map((data: TopicItemsInterface) => (
              <p
                key={data.type}
                className={`category-title ${activeType === data.type ? "active-category" : ""}`}
                onClick={() => setActiveType(data.type)}
                style={{ color: activeType === data.type ? "#062151" : "" }}
              >
                {data.type_name}
              </p>
            ))}
          </div>
        </div>
      )}
      <div className="container-for-content">
        <div className="top-area">
          <div className="top">
            <div className="icon-content">
              <img src={hasTopicData?.icon || ""} alt={hasTopicData?.title} />
              <span>{hasTopicData?.title}</span>
            </div>
            <h3>{hasTopicData?.subtitle}</h3>
          </div>
          <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(hasTopicData?.subcontent || "") }} />
        </div>
        {topicItemsInner.map((content: TopicItemsInnerInterface) => (
          <div className='container-for-content_inner' key={content.id}>
            <div className="container-for-content_inner_item">
              <h5>{content?.title}</h5>
              <div className="files">
                {content?.files && content?.files?.length > 0 ? (
                  content?.files?.map((files: TopicItemsInnerFiles) => (
                    <div className="file" key={files?.id}>
                      <article className="left-descript">
                        <div className="icon">
                          <img src="/fileicon.svg" alt="" />
                        </div>
                        <h4>{files?.title}</h4>
                      </article>
                      <ButtonComponent
                        title='Bax'
                        icon='/eye.svg'
                        class_name='show-file'
                        target='_blank'
                        href={files?.file_path}
                      />
                    </div>
                  ))
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Topic