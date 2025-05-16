import React from 'react'
import VideoCard from '../../../ui/VideoCard'
import ShowMorePagination from '../../../ui/ShowMorePagination';
import { useGalleryVideosData } from '../../../hooks/requests/useGalleryVideosData';
import Loader from '../../../ui/Loader';
import { GalleryImagesInterface } from '../../../api/types/gallery';

const Videos: React.FC = () => {

  const { fetchVideos, isInitialLoading, videosData, isLoadingMore, lastPage } = useGalleryVideosData();
  const [page, setPage] = React.useState<number>(1);

  const handleMoreButton = () => {
    if (page < lastPage) {
      setPage((prev) => prev + 1);
    }
  }

  React.useEffect(() => {
    fetchVideos(page);
  }, [page]);

  if (isInitialLoading) return <Loader />

  return (
    <section className='rendered-container'>
      <p className='title-for-length'>Bu səhifədə {videosData?.length || 0} Video</p>
      <div className="grid-content">
        {videosData?.map((data: GalleryImagesInterface) => (
          <VideoCard data={data} key={data?.id} />
        ))}
      </div>
      <ShowMorePagination
        counterValue={12}
        dataLength={videosData?.length}
        initialValue={12}
        next={page}
        setNext={handleMoreButton}
        title={isLoadingMore ? "Yüklənir..." : "Daha çox"}
      />
    </section>
  )
}

export default Videos