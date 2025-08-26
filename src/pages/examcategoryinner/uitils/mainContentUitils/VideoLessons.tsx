import React from 'react';
import { ExamSubCategories } from '../../../../api/types/exams';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../../../../ui/Loader';
import { useVideoLessons } from '../../../../hooks/requests/helpers/examInners/useVideoLessons';
import {
  VideoLessonsInterface,
  VideoLessonsItemsInterface,
} from '../../../../api/types/examinners/videolessons';
import DOMPurify from 'dompurify';
import VideoModal from './VideoModal';
import { setVideo } from '../../../../store/videoSlice';

interface Props {
  finded: ExamSubCategories;
}

const VideoLessons: React.FC<Props> = ({ finded }) => {
  const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

  const { hasVideoLessons, VideoLessonsLoading, InvalidateVideoLessons } =
    useVideoLessons(finded?.slug[lang as keyof typeof finded.slug]);

  // State for content-based active category tracking
  const [activeType, setActiveType] = React.useState<number | null>(null);

  const selectedItem = hasVideoLessons?.find((item: VideoLessonsInterface) => {
    return activeType === item.type;
  });

  // select a video
  const hasSelectedItem =
    selectedItem && selectedItem?.items && selectedItem?.items?.length > 0
      ? selectedItem?.items
      : [];

  const [selectedVideo, setSelectedVideo] = React.useState<number | null>(null);

  const findedVideo = hasSelectedItem?.find((item: VideoLessonsItemsInterface) => {
    return selectedVideo === item?.id;
  });

  React.useEffect(() => {
    if (hasVideoLessons && hasVideoLessons.length > 0 && activeType === null) {
      setActiveType(hasVideoLessons[0].type);
    }
  }, [hasVideoLessons, activeType]);

  React.useEffect(() => {
    if (selectedItem?.items && selectedItem.items.length > 0) {
      setSelectedVideo(selectedItem.items[0].id);
    }
  }, [selectedItem]);

  // set video modal
  const dispatch = useDispatch();
  const videoModal = useSelector((state: any) => state.videoState.isVideo);

  React.useEffect(() => {
    dispatch(setVideo(null));
  }, [activeType, selectedVideo]);

  React.useEffect(() => {
    InvalidateVideoLessons('video_lessons_key');
  }, []);

  if (!finded || VideoLessonsLoading) return <Loader />;

  return (
    <section className="videolessons">
      {videoModal === findedVideo?.id && (
        <VideoModal
          videoUrl={findedVideo?.video_url || ''}
          videoType={findedVideo?.video_type ?? 'iframe'}
        />
      )}
      <div className="top-title-main">
        <h2 className="content-name">Video dərslər</h2>
        <div className="right-category">
          {hasVideoLessons?.map((item: VideoLessonsInterface) => (
            <p
              key={item.type}
              className={`category-title ${
                activeType === item.type ? 'active-category' : ''
              }`}
              onClick={() => setActiveType(item.type)}
              style={{ color: activeType === item.type ? '#062151' : '' }}
            >
              {item.type_name}
            </p>
          ))}
        </div>
      </div>
      <div className="container-for-content_video">
        <div className="left">
          <h6 className="cat-title">{selectedItem?.type_name || ''} üzrə</h6>
          <div className="video-titles">
            {hasSelectedItem?.map((item: VideoLessonsItemsInterface) => (
              <span
                onClick={() => setSelectedVideo(item?.id)}
                className={`item-title ${selectedVideo === item.id ? 'selected' : ''}`}
                key={item?.id}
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
                  alt={findedVideo.title}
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

export default VideoLessons;
