import React from 'react'
import ImageCard, { GalleryData, GalleryInterface } from '../../../ui/ImageCard'
import ShowMorePagination from '../../../ui/ShowMorePagination'

const Images: React.FC = () => {

  const [next, setNext] = React.useState<number>(20);

  const innerImages = GalleryData?.flatMap((g: GalleryInterface) => g?.innerImages);

  return (
    <section className='rendered-container'>
      <p className='title-for-length'>{GalleryData?.length + innerImages?.length} Şəkil</p>
      <div className="grid-content">
        {GalleryData?.slice(0, next)?.map((data: GalleryInterface) => (
          <ImageCard data={data} key={data?.id} />
        ))}
      </div>
      <ShowMorePagination counterValue={12} dataLength={GalleryData?.length} initialValue={20} next={next} setNext={setNext} title='Daha çox' />
    </section>
  )
}

export default Images