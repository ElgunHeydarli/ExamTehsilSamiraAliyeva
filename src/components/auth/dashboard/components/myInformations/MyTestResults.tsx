import React from 'react'
import TitleComponent from '../../../../../ui/TitleComponent'
// import ButtonComponent from '../../../../../ui/ButtonComponent';
import { useTestForDashboard } from '../../../../../hooks/requests/helpers/examInners/useTestForDashboard';
import Loader from '../../../../../ui/Loader';
import { ResultsForDashboard } from '../../../../../api/types/examinners/test_results';
// import { useDispatch } from 'react-redux';
// import { setModal } from '../../../../../store/startTestModal';

const MyTestResults: React.FC = () => {

  // const dispatch = useDispatch();

  const { DTResultInvalidate, DTResultLoading, hasResults } = useTestForDashboard();

  React.useEffect(() => {
    DTResultInvalidate("dt_test_results_key");
  }, []);

  if (DTResultLoading) return <Loader />

  return (
    <div className='my-test-results'>
      <TitleComponent title='Test nəticələrim' customStyle={{ fontSize: "20px" }} />
      <div className="grid-tests">
        {hasResults?.map((data: ResultsForDashboard) => (
          <div key={data?.id} className='test-item'>
            <div className="left">
              <div className="text-and-results">
                {data.percentage && (
                  data?.percentage?.endsWith("%") ? (
                    <p className="result">
                      Nəticə: {data?.percentage}
                    </p>
                  ) : (
                    <p className="result">
                      Nəticə: {data?.percentage}%
                    </p>
                  )
                )}
                <div className="true">
                  <img src="/ss.svg" alt="Success and true answers" />
                  <p>{data?.questionCorrect} düz</p>
                </div>
                <div className="false">
                  <img src="/false.svg" alt="False answers" />
                  <p>{data?.unQuestionCorrect} səhv</p>
                </div>
                <div className="no_ans">
                  <img src="/noans.svg" alt="Without answer" />
                  <p>{data?.unAnswers} cavabsız</p>
                </div>
              </div>
              <p className='desc'><span>Mövzu:</span>{data?.topic}</p>
            </div>
            {/* <ButtonComponent
              title='Yenidən başla'
              icon='/reload.svg'
              pStyle={{ color: "#407DF2" }}
              style={{ border: "2px solid #407DF266", backgroundColor: "transparent" }}
              onClickFunc={() => {
                const lsKey = `test-timer-`
                dispatch(setModal(true));
                localStorage.removeItem(lsKey);
              }}
            /> */}
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyTestResults