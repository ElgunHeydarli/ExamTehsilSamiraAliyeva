import React from 'react'
import DOMPurify from 'dompurify';
import { LessonsAllInterface } from '../../../api/types/lessons_all';

type Props = {
  finded: LessonsAllInterface;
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