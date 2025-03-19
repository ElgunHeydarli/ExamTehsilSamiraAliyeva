import React, { useState } from 'react';
import TestBankCard, { TestBankCardInterface, TestsData } from '../../../ui/TestBankCard';
import ShowMorePagination from '../../../ui/ShowMorePagination';

const Banks: React.FC = () => {
  const [next, setNext] = useState<number>(16);

  return (
    <section className='banks-grid'>
      <p>{TestsData?.length} Kitab</p>
      <div className="grid">
        {TestsData?.slice(0, next)?.map((data: TestBankCardInterface) => (
          <TestBankCard data={data} key={data?.id} />
        ))}
      </div>
      <ShowMorePagination
        title='Daha çox'
        initialValue={16}
        counterValue={8}
        dataLength={TestsData?.length}
        setNext={setNext}
        next={next}
      />
    </section>
  );
}

export default Banks;
