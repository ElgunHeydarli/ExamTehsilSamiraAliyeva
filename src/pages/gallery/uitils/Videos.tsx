import React from 'react'
import VideoCard, { GalleryVideo, GalleryVideoData } from '../../../ui/VideoCard'
import ShowMorePagination from '../../../ui/ShowMorePagination';

const Videos: React.FC = () => {

  const [next, setNext] = React.useState<number>(8);

  return (
    <section className='rendered-container'>
      <p className='title-for-length'>Video</p>
      <div className="grid-content">
        {GalleryVideoData?.slice(0, next)?.map((data: GalleryVideo) => (
          <VideoCard data={data} key={data?.id} />
        ))}
      </div>
      <ShowMorePagination counterValue={8} dataLength={GalleryVideoData?.length} initialValue={8} next={next} setNext={setNext} title='Daha çox' />
    </section>
  )
}

export default Videos