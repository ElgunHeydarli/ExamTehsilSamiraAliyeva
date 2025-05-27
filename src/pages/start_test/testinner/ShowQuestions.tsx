import React from 'react'
import "../../../styles/page/start_test.scss"
// import HeroTestInner from './HeroTestInner'
// import { TestQuestionsData } from './TestInner'
// import Questions from './Questions'

const ShowQuestions:React.FC = () => {
  return (
    <div className='show-questions-wrapper'>
        <div className="show-questions">
            {/* <HeroTestInner data={TestQuestionsData} />
            <Questions data={TestQuestionsData} /> */}
        </div>
    </div>
  )
}

export default ShowQuestions