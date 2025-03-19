import React from 'react'
import { Question, QuestionOptions, TestInterface } from './TestInner'
import ButtonComponent from '../../../ui/ButtonComponent';

type Props = {
  data: TestInterface;
}

const Questions: React.FC<Props> = ({ data }) => {

  // selected option 
  const [selectedOption, setSelectedOption] = React.useState<{ [key: number]: number | null }>({});
  const handleSelectedOption = (questionId: number, optionId: number) => {
    setSelectedOption((prev) => ({
      ...prev,
      [questionId]: prev[questionId] === optionId ? null : optionId,
    }));
  }

  return (
    <div className='questions-container'>
      {data?.questions?.map((question: Question, index: number) => (
        <div key={question?.id} className='question-item'>
          <div className="top-title-question">
            <span className="title-question-counter">Sual {index + 1}.</span>
            <h3 className='title-question'>{question?.question}</h3>
          </div>
          <div className={`options-questions ${question?.type === "aciq_tipli" ? "opentype" : ""}`}>
            {question?.options?.map((option: QuestionOptions, index: number) => {
              if (question.type === "aciq_tipli") {
                return (
                  <div key={option?.id}
                    className={`item-option-opentype ${selectedOption[question?.id] === option?.id ? "selected" : ""}`}
                    onClick={() => handleSelectedOption(question?.id, option?.id)}
                  >
                    <textarea name="opentype_question" required></textarea>
                  </div>
                )
              } else {
                return (
                  <div key={option?.id}
                    className={`item-option ${selectedOption[question?.id] === option?.id ? "selected" : ""}`}
                    onClick={() => handleSelectedOption(question?.id, option?.id)}
                  >
                    <div className="left-texts">
                      <span className="count-with-letter">{String.fromCharCode(65 + index)}</span>
                      <p>{option?.option}</p>
                    </div>
                    <input
                      type="radio"
                      checked={selectedOption[question?.id] === option?.id}
                      name={`selected_question_option_${option?.id}`}
                      required
                      className='radio-option'
                      onChange={() => handleSelectedOption(question?.id, option?.id)}
                    />
                  </div>
                )
              }
            })}
          </div>
        </div>
      ))}
      <div className="stop-exam">
        <ButtonComponent href='/suallar/neticeler' title='İmtahanı bitir' class_name='stop-exam-btn' />
      </div>
    </div>
  )
}

export default Questions