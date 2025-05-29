import React from 'react'
import ButtonComponent from '../../../ui/ButtonComponent';
import { ExamQuestions, ExamQuestionsVariants, TestInnerInterface } from '../../../api/types/examinners/testInner';
import { EndTestData, useTests } from '../../../hooks/requests/helpers/examInners/useTests';
import Loader from '../../../ui/Loader';
import { toast } from 'react-toastify';

type Props = {
  data: TestInnerInterface;
  testSlug: string;
  slug: string;
}

const QuestionsShowPage: React.FC<Props> = ({ data, slug, testSlug }) => {

  const { EndTest, loadingTest, InvalidateTests, InvalidateTestsInner } = useTests(slug, testSlug);

  // selected option 
  const [selectedOption, setSelectedOption] = React.useState<{ [key: number]: number | null }>({});
  const [openAnswers, setOpenAnswers] = React.useState<{ [key: number]: string }>({});

  const handleSelectedOption = (questionId: number, optionId: number) => {
    setSelectedOption((prev) => ({
      ...prev,
      [questionId]: prev[questionId] === optionId ? null : optionId,
    }));
  }

  const questions = data?.questions && data?.questions?.length > 0
    ? data?.questions : [];

  // end exam
  const handleEndExam = () => {
    // Validation
    const hasEmptyAnswer = data.questions.some((question: ExamQuestions) => {
      if (question.type === 2) {
        return !openAnswers[question.id] || openAnswers[question.id].trim() === "";
      } else {
        return selectedOption[question.id] == null;
      }
    });

    if (hasEmptyAnswer) {
      toast.info("Zəhmət olmasa bütün sualları cavabladığınızdan əmin olun.", {
        position: "bottom-right",
      });
      return;
    }

    // if is Valid send SendedData
    const sendedData: EndTestData[] = data.questions.map((question: ExamQuestions) => {
      if (question.type === 2) {
        return {
          question_id: question.id,
          answer_text: openAnswers[question.id],
        };
      } else {
        return {
          question_id: question.id,
          answer_id: selectedOption[question.id]!,
        };
      }
    });

    EndTest(slug, testSlug, sendedData);
  };

  React.useEffect(() => {
    InvalidateTests("tests_maincontent_key");
    InvalidateTestsInner("tests_inner_key");
  }, []);

  return (
    <div className='questions-container'>
      {questions?.map((question: ExamQuestions, index: number) => (
        <div key={question?.id} className='question-item'>
          <div className="top-title-question">
            <span className="title-question-counter">Sual {index + 1}.</span>
            <h3 className='title-question'>{question?.title}</h3>
          </div>

          <div className={`options-questions ${question?.type === 2 ? "opentype" : ""}`}>
            {question?.type === 2 ? (
              <div className="item-option-opentype">
                <textarea
                  name={`open_question_${question.id}`}
                  required
                  placeholder="Cavabınızı yazın..."
                  value={openAnswers[question.id] || ""}
                  onChange={(e) => {
                    setOpenAnswers((prev) => ({
                      ...prev,
                      [question.id]: e.target.value,
                    }));
                  }}
                />
              </div>
            ) : (
              question?.variants?.map((option: ExamQuestionsVariants, index: number) => (
                <div
                  key={option?.id}
                  className={`item-option ${selectedOption[question?.id] === option?.id ? "selected" : ""}`}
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

      <div className="stop-exam">
        {loadingTest === "end" ? (
          <Loader style={{ transform: "scale(0.6)", willChange: "contents" }} />
        ) : (
          <ButtonComponent
            isButton
            title='İmtahanı bitir'
            class_name='stop-exam-btn'
            onClickFunc={() => handleEndExam()}
          />
        )}
      </div>
    </div>
  )
}

export default QuestionsShowPage