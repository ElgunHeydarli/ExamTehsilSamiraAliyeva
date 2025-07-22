// page test banks
import React from 'react';
import TestBankCard from '../../../ui/TestBankCard';
import ShowMorePagination from '../../../ui/ShowMorePagination';
import { useLessonsData } from '../../../hooks/requests/useLessonsData';
import Loader from '../../../ui/Loader';
import { LessonsAllInterface } from '../../../api/types/lessons_all';
import useGetRequest from '../../../api/customRequest';
import { useDispatch } from 'react-redux';
import { setWpNumber } from '../../../store/wpNumberSlice';

const Banks: React.FC = () => {
  // FOR Whatsapp Number
  // get all text books for homepage
  const {
    innerData,
  } = useGetRequest<any>('home-textbooks', 'home_textbooks_key');
  
  // set for state whatsapp number
  const dispatch = useDispatch();
  React.useEffect(() => {
    if (innerData && innerData.whatsapp_textbook_number) {
      dispatch(setWpNumber(innerData?.whatsapp_textbook_number || ""));
    }
  }, [innerData]);

  const { fetchLessons, isInitialLoading, isLoadingMore, lastPage, lessons } = useLessonsData();
  const [page, setPage] = React.useState<number>(1);

  const handleMoreButton = () => {
    if (page < lastPage) {
      setPage((prev) => prev + 1);
    }
  }

  React.useEffect(() => {
    fetchLessons(page)
  }, [page]);

  if (isInitialLoading) return <Loader />;

  return (
    <section className='banks-grid'>
      <p>{lessons?.length} Kitab</p>
      <div className="grid">
        {lessons?.map((data: LessonsAllInterface) => (
          <TestBankCard data={data} key={data?.id} />
        ))}
      </div>
      <ShowMorePagination
        title={isLoadingMore ? "Yüklənir..." : "Daha çox"}
        initialValue={12}
        counterValue={12}
        dataLength={lessons?.length}
        setNext={handleMoreButton}
        next={page}
      />
    </section>
  );
}

export default Banks;
