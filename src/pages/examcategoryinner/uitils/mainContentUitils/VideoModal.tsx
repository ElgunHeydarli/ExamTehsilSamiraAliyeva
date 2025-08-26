import React from 'react';
import { useDispatch } from 'react-redux';
import { setVideo } from '../../../../store/videoSlice';
import { IoIosCloseCircle } from 'react-icons/io';
import { VideoType } from '../../../../api/types/examinners/videolessons';

interface Props {
  videoUrl: string;
  videoType: VideoType;
}

const VideoModal: React.FC<Props> = ({ videoUrl, videoType = 'iframe' }) => {
  const dispatch = useDispatch();
  const modalRef = React.useRef<HTMLDivElement | null>(null);

  const outsideClick = (e: MouseEvent) => {
    if (modalRef.current && !modalRef.current?.contains(e.target as Node)) {
      dispatch(setVideo(null));
    }
  };

  React.useEffect(() => {
    document.addEventListener('mousedown', outsideClick);
    return () => document.removeEventListener('mousedown', outsideClick);
  }, []);

  return (
    <div className="videomodal-overlay">
      <IoIosCloseCircle
        className="close-icon"
        onClick={() => dispatch(setVideo(null))}
      />
      <div className="videomodal" ref={modalRef}>
        {videoUrl &&
          (videoType === 'iframe' ? (
            <iframe
              width="100%"
              height="100%"
              src={videoUrl.replace('watch?v=', 'embed/')}
              title="Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video controls width="100%" height="100%">
              <source src={videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ))}
      </div>
    </div>
  );
};

export default VideoModal;
