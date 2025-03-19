import React from 'react'

type Props = {
    title: string;
    customStyle?: React.CSSProperties;
}

const ExamCountInformation: React.FC<Props> = ({ title, customStyle }) => {
    return (
        <div className='section-exam-count-information'>
            <div className="profiles-for-info">
                <img src="/user1.svg" alt="" />
                <img src="/user2.svg" alt="" />
                <img src="/user3.svg" alt="" />
            </div>
            <p style={customStyle} className='info'>{title}</p>
        </div>
    )
}

export default ExamCountInformation