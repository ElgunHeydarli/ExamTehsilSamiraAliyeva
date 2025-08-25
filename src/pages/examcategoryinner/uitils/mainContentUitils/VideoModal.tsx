import React from 'react';
import { useDispatch } from 'react-redux';
import { setVideo } from '../../../../store/videoSlice';
import { IoIosCloseCircle } from 'react-icons/io';

interface Props {
  videoUrl: string;
}

const VideoModal: React.FC<Props> = ({ videoUrl }) => {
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
        {videoUrl && (
          <iframe
            width="100%"
            height="100%"
            src={videoUrl.replace('watch?v=', 'embed/')}
            title="Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
};

export default VideoModal;
