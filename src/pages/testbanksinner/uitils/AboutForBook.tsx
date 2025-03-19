import React from 'react'
import { TestBankCardInterface } from '../../../ui/TestBankCard'
import DOMPurify from 'dompurify';

type Props = {
  finded: TestBankCardInterface;
}

const AboutForBook: React.FC<Props> = ({ finded }) => {
  return (
    <article className='about-for-book'>
      {finded ? (
        <div className='description-testbankinner' dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(finded?.description || "") }} />
      ) : null}
    </article>
  )
}

export default AboutForBook