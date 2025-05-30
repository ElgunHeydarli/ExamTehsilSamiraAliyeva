import React from 'react'
import { TestInnerInterface } from '../../../api/types/examinners/testInner';
import { useTests } from '../../../hooks/requests/helpers/examInners/useTests';
import "../../../styles/page/start_test.scss"
import { useTestResults } from '../../../hooks/requests/helpers/examInners/useTestResults';
import Loader from '../../../ui/Loader';
import { ResultsForComparisonQuestions, ResultsForComparisonQuestionsVariants } from '../../../api/types/examinners/test_results';

type Props = {
  data: TestInnerInterface;
  testSlug: string;
  slug: string;
}

const QuestionsShowPage: React.FC<Props> = ({ slug, testSlug }) => {

  const { InvalidateTests, InvalidateTestsInner } = useTests(slug, testSlug);

  // selected option 
  const [selectedOption, setSelectedOption] = React.useState<{ [key: number]: number | null }>({});
  const [openAnswers, setOpenAnswers] = React.useState<{ [key: number]: string }>({});

  const handleSelectedOption = (questionId: number, optionId: number) => {
    setSelectedOption((prev) => ({
      ...prev,
      [questionId]: prev[questionId] === optionId ? null : optionId,
    }));
  }

  // const questions = data?.questions && data?.questions?.length > 0
  //   ? data?.questions : [];

  const getAnswerClassName = (isCorrect: boolean, userSelected: boolean, checkUserAnswer: boolean): string => {
    if (checkUserAnswer) {
      if (isCorrect && userSelected) return "green_ans"; // True and True
      if (isCorrect && !userSelected) return "green_ans"; // True but not selected
      if (!isCorrect && userSelected) return "red_ans"; // True and False 
    }
    return "not_selecteds";
  };



  const { showingData, ShowingResultsLoading, ShowingResultsInvalidate } = useTestResults(slug, testSlug);

  const questions = showingData?.questions || [];

  React.useEffect(() => {
    InvalidateTests("tests_maincontent_key");
    InvalidateTestsInner("tests_inner_key");
    ShowingResultsInvalidate("showing_results_key");
  }, []);

  if (ShowingResultsLoading) return <Loader />

  return (
    <div className='questions-container'>
      {questions?.map((question: ResultsForComparisonQuestions, index: number) => (
        <div key={question?.id} className='question-item'>
          <div className="top-title-question">
            <span className="title-question-counter">Sual {index + 1}.</span>
            <h3 className='title-question'>{question?.title}</h3>
          </div>

          <div className={`options-questions ${question?.type === 2 ? "opentype" : ""}`}>
            {question?.type === 2 ? (
              <div className="item-option-opentype-for-show-questions">
                <textarea
                  name={`open_question_${question.id}`}
                  required
                  id='show-question-textarea'
                  // @ts-expect-error question is include answer for defination
                  value={openAnswers[question.id] || question?.answer}
                  onChange={(e) => {
                    setOpenAnswers((prev) => ({
                      ...prev,
                      [question.id]: e.target.value,
                    }));
                  }}
                />
              </div>
            ) : (
              question?.variants?.map((option: ResultsForComparisonQuestionsVariants, index: number) => (
                <div
                  key={option?.id}
                  className={`item-option-for-show-questions ${getAnswerClassName(option?.isCorrect, option?.userSelected, question?.checkUserAnswer)}`}
                  onClick={() => handleSelectedOption(question?.id, option?.id)}
                >
                  <div className="left-texts">
                    <span className="count-with-letter">{String.fromCharCode(65 + index)}</span>
                    <p>{option?.title}</p>
                  </div>
                  <input
                    type="radio"
                    checked={selectedOption[question?.id] === option?.id}
                    name={`selected_question_option_${question?.id}`}
                    required
                    className='radio-option'
                    onChange={() => handleSelectedOption(question?.id, option?.id)}
                  />
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default QuestionsShowPage