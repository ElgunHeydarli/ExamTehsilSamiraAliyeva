import React from 'react'
import ImageCard from '../../../ui/ImageCard'
import ShowMorePagination from '../../../ui/ShowMorePagination'
import { useGalleryImagesData } from '../../../hooks/requests/useGalleryImagesData'
import Loader from '../../../ui/Loader'
import { GalleryImagesInterface } from '../../../api/types/gallery'

const Images: React.FC = () => {

  const { fetchImages, isInitialLoading, imagesData, isLoadingMore, lastPage } = useGalleryImagesData();
  const [page, setPage] = React.useState<number>(1);

  const handleMoreButton = () => {
    if (page < lastPage) {
      setPage((prev) => prev + 1);
    }
  }

  React.useEffect(() => {
    fetchImages(page);
  }, [page]);

  if (isInitialLoading) return <Loader />

  return (
    <section className='rendered-container'>
      <p className='title-for-length'>Bu səhifədə {imagesData?.length || 0} Şəkil</p>
      <div className="grid-content">
        {imagesData?.map((data: GalleryImagesInterface) => (
          <ImageCard data={data} key={data?.id} />
        ))}
      </div>
      <ShowMorePagination
        counterValue={12}
        dataLength={imagesData?.length}
        initialValue={20}
        next={page}
        setNext={handleMoreButton}
        title={isLoadingMore ? "Yüklənir" : "Daha çox"}
      />
    </section>
  )
}

export default Images