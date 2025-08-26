import React from 'react';
import { ExamSubCategories } from '../../../../api/types/exams';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../../../../ui/Loader';
import { VideoRolicsInterface } from '../../../../api/types/examinners/videolessons';
import DOMPurify from 'dompurify';
import VideoModal from './VideoModal';
import { setVideo } from '../../../../store/videoSlice';
import { useVideoRolics } from '../../../../hooks/requests/helpers/examInners/useVideoRolics';

interface Props {
  finded: ExamSubCategories;
}

const VideoRolics: React.FC<Props> = ({ finded }) => {
  const dispatch = useDispatch();

  const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);
  const videoModal = useSelector((state: any) => state.videoState.isVideo);

  const { VideoRolicsLoading, hasVideoRolics, InvalidateVideoRolicData } =
    useVideoRolics(finded?.slug[lang as keyof typeof finded.slug]);

  const [selectedVideo, setSelectedVideo] = React.useState<number | null>(null);

  const findedVideo = hasVideoRolics?.find(
    (item: VideoRolicsInterface) => item?.id === selectedVideo,
  );

  React.useEffect(() => {
    if (hasVideoRolics && hasVideoRolics.length > 0 && selectedVideo === null) {
      const firstVideoId = hasVideoRolics[0].id;
      setSelectedVideo(firstVideoId);
    }
  }, [hasVideoRolics, selectedVideo]);

  React.useEffect(() => {
    return () => {
      dispatch(setVideo(null));
    };
  }, [dispatch]);

  React.useEffect(() => {
    InvalidateVideoRolicData('video_rolics_key');
  }, []);

  if (!finded || VideoRolicsLoading) return <Loader />;

  return (
    <section className="videolessons">
      {videoModal === findedVideo?.id && (
        <VideoModal
          videoUrl={findedVideo?.video_url || ''}
          videoType={findedVideo?.video_type ?? 'iframe'}
        />
      )}

      <div className="top-title-main">
        <h2 className="content-name">Qısa video roliklər</h2>
      </div>

      <div className="container-for-content_video">
        <div className="left">
          <div className="video-titles">
            {hasVideoRolics?.map((item: VideoRolicsInterface) => (
              <span
                key={item?.id}
                onClick={() => setSelectedVideo(item?.id)}
                className={`item-title ${selectedVideo === item.id ? 'selected' : ''}`}
              >
                {item?.title}
              </span>
            ))}
          </div>
        </div>

        <div className="right">
          {findedVideo && (
            <div className="top-video-area">
              <div className="video-area">
                <img
                  src={findedVideo?.thumbnail || ''}
                  className="thumbnail"
                  alt={findedVideo?.title}
                />
                <button
                  type="button"
                  className="play-video-btn"
                  onClick={() => dispatch(setVideo(findedVideo?.id))}
                >
                  <img
                    className="play-btn"
                    role="button"
                    src="/play_circle.svg"
                    alt="play-button"
                  />
                </button>

                {videoModal === findedVideo?.id && (
                  <div className="video-wrapper">
                    {findedVideo.video_type === 'iframe' ? (
                      <iframe
                        src={findedVideo.video_url}
                        title={findedVideo.title}
                        width="100%"
                        height="100%"
                        allowFullScreen
                      ></iframe>
                    ) : (
                      <video controls width="100%" height="100%">
                        <source src={findedVideo.video_url} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    )}
                  </div>
                )}
              </div>

              <div className="description-section">
                <span className="date">{findedVideo?.date}</span>
                <p className="title">{findedVideo?.title}</p>
              </div>

              <div
                className="descrp"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(findedVideo?.description || ''),
                }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default VideoRolics;
