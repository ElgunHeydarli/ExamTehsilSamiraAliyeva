import React from 'react';
import { ExamSubCategories } from '../../../../api/types/exams';
import { VideoFileType } from '../../../../hooks/requests/helpers/examInners/useInterviewPreparations';
import Loader from '../../../../ui/Loader';
import { useSelector } from 'react-redux';
import ButtonComponent from '../../../../ui/ButtonComponent';
import { useCriticalReadings } from '../../../../hooks/requests/helpers/examInners/useCriticalReadings';

interface Props {
  finded: ExamSubCategories;
}

const CriticalReadings: React.FC<Props> = ({ finded }) => {
  const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);
  const {
    CriticalReadingsLoading,
    CriticalReadingsData,
    files,
    videos,
    InvalidateCriticalReadingsData,
  } = useCriticalReadings(finded?.slug[lang as keyof typeof finded.slug]);

  const [activeType, setActiveType] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (
      CriticalReadingsData &&
      Array.isArray(CriticalReadingsData) &&
      CriticalReadingsData?.length > 0
    ) {
      setActiveType(CriticalReadingsData[0]?.type || 1);
    }
  }, [CriticalReadingsData]);

  React.useEffect(() => {
    InvalidateCriticalReadingsData('critical_readings_key');
  }, []);

  if (CriticalReadingsLoading) return <Loader />;

  const RenderFiles = () => (
    <div className="files">
      {files?.files?.map((file: any) => (
        <div className="file" key={file.id}>
          <article className="left-descript">
            <div className="icon">
              <img src="/fileicon.svg" alt="" />
            </div>
            <h4>{file?.title}</h4>
          </article>
          <ButtonComponent
            title="Bax"
            icon="/eye.svg"
            class_name="show-file"
            target="_blank"
            href={file?.file_url}
          />
        </div>
      ))}
    </div>
  );

  const RenderVideos = () => (
    <div className="video-grid">
      {videos?.map((video: VideoFileType) => {
        if (video.video_type === 'iframe') {
          let embedUrl = video.video_url;
          // if (embedUrl.includes('youtube.com/watch')) {
          //   embedUrl = embedUrl.replace('watch?v=', 'embed/');
          // } else if (embedUrl.includes('youtu.be/')) {
          //   embedUrl = embedUrl.replace('youtu.be/', 'youtube.com/embed/');
          // }
          // if (embedUrl.includes('vimeo.com/') && !embedUrl.includes('player.vimeo')) {
          //   const id = embedUrl.split('/').pop();
          //   embedUrl = `https://player.vimeo.com/video/${id}`;
          // }

          return (
            <div className="item-grid" key={video.id}>
              <div className="top-video">
                <iframe
                  width="100%"
                  height="315"
                  src={embedUrl}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="title-area">
                <h4>{video.title}</h4>
              </div>
            </div>
          );
        } else {
          // local video
          return (
            <div className="item-grid" key={video.id}>
              <div className="top-video">
                <video controls width="100%" height="315">
                  <source src={video.video_url} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="title-area">
                <h4>{video.title}</h4>
              </div>
            </div>
          );
        }
      })}
    </div>
  );

  return (
    <section className="interview-preparations">
      <div className="top-title-main">
        <h2 className="content-name">Tənqidi oxu</h2>
        <div className="right-category">
          {CriticalReadingsData?.map((item: any) => (
            <p
              key={item?.type}
              className={`category-title ${
                activeType === item?.type ? 'active-category' : ''
              }`}
              onClick={() => setActiveType(item?.type)}
              style={{ color: activeType === item?.type ? '#062151' : '' }}
            >
              {item?.type_name}
            </p>
          ))}
        </div>
      </div>
      <div className="bottom-main">
        <div
          className="top-title-content"
          style={{ display: activeType === 1 ? 'none' : '' }}
        >
          <div className="top">
            <div className="logo">
              <img src="/tenqidioxuu.svg" alt="" />
              <span>Tənqidi oxu</span>
            </div>
            <h2>{files?.title || ''}</h2>
          </div>
        </div>
        {activeType === 1 ? (
          <RenderVideos />
        ) : activeType === 2 ? (
          <RenderFiles />
        ) : null}
      </div>
    </section>
  );
};

export default CriticalReadings;
