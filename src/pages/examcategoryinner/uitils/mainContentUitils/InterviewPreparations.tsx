import React from 'react';
import { ExamSubCategories } from '../../../../api/types/exams';
import {
  useInterviewPreparations,
  VideoFileType,
} from '../../../../hooks/requests/helpers/examInners/useInterviewPreparations';
import Loader from '../../../../ui/Loader';
import { useSelector } from 'react-redux';
import ButtonComponent from '../../../../ui/ButtonComponent';

interface Props {
  finded: ExamSubCategories;
}

const InterviewPreparations: React.FC<Props> = ({ finded }) => {
  const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);
  const { InterviewPrepLoading, InterviewPrepData, files, videos, InvalidateIntPrep } =
    useInterviewPreparations(finded?.slug[lang as keyof typeof finded.slug]);

  const [activeType, setActiveType] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (
      InterviewPrepData &&
      Array.isArray(InterviewPrepData) &&
      InterviewPrepData?.length > 0
    ) {
      setActiveType(InterviewPrepData[0]?.type || 1);
    }
  }, [InterviewPrepData]);

  React.useEffect(() => {
    InvalidateIntPrep('interview_prep_key');
  }, []);

  if (InterviewPrepLoading) return <Loader />;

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

          // // YouTube watch?v= → embed/
          // if (embedUrl.includes('youtube.com/watch')) {
          //   embedUrl = embedUrl.replace('watch?v=', 'embed/');
          // }
          // // youtu.be → youtube.com/embed
          // else if (embedUrl.includes('youtu.be/')) {
          //   embedUrl = embedUrl.replace('youtu.be/', 'youtube.com/embed/');
          // }
          // // Vimeo linklerini player.vimeo embed formatına çevir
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
        <h2 className="content-name">Müsahibəyə hazırlıq</h2>
        <div className="right-category">
          {InterviewPrepData?.map((item: any) => (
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
              <img src="/ddd.svg" alt="" />
              <span>Müsahibəyə hazırlıq</span>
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

export default InterviewPreparations;
