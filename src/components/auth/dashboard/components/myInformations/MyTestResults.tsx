import React from 'react'
import TitleComponent from '../../../../../ui/TitleComponent'
import ButtonComponent from '../../../../../ui/ButtonComponent';

export interface TestResultInterface {
  id: number;
  subject: string;
  trueAns: number;
  falseAns: number;
  noAns: number;
  result: number;
}

export const TestResultData: TestResultInterface[] = [
  {
    id: 1,
    trueAns: 23,
    falseAns: 3,
    noAns: 0,
    result: 85,
    subject: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    id: 2,
    trueAns: 23,
    falseAns: 3,
    noAns: 0,
    result: 85,
    subject: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    id: 3,
    trueAns: 23,
    falseAns: 3,
    noAns: 0,
    result: 85,
    subject: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
]

const MyTestResults: React.FC = () => {
  return (
    <div className='my-test-results'>
      <TitleComponent title='Test nəticələrim' customStyle={{ fontSize: "20px" }} />
      <div className="grid-tests">
        {TestResultData?.map((data: TestResultInterface) => (
          <div key={data?.id} className='test-item'>
            <div className="left">
              <div className="text-and-results">
                <p className="result">
                  Nəticə: {data?.result}%
                </p>
                <div className="true">
                  <img src="/ss.svg" alt="Success and true answers" />
                  <p>{data?.trueAns} düz</p>
                </div>
                <div className="false">
                  <img src="/false.svg" alt="False answers" />
                  <p>{data?.falseAns} səhv</p>
                </div>
                <div className="no_ans">
                  <img src="/noans.svg" alt="Without answer" />
                  <p>{data?.noAns} cavabsız</p>
                </div>
              </div>
              <p className='desc'><span>Mövzu:</span>{data?.subject}</p>
            </div>
            <ButtonComponent title='Yenidən başla'
              icon='/reload.svg'
              pStyle={{ color: "#407DF2" }}
              style={{ border: "2px solid #407DF266", backgroundColor: "transparent" }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyTestResults