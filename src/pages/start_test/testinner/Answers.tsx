import React from 'react'
import ButtonComponent from '../../../ui/ButtonComponent';

interface ResultInformation {
    id: number;
    icon: string;
    count: number;
    title: string;
    color: string;
}

interface ResultGeneralInformation {
    id: number;
    title: string;
    icon: string;
}

const ResultGeneralInformationData: ResultGeneralInformation[] = [
    {
        id: 1,
        icon: "/successblack.svg",
        title: "Düz cavab",
    },
    {
        id: 2,
        icon: "/closeblack.svg",
        title: "Səhv cavab",
    },
    {
        id: 3,
        icon: "/radiusblack.svg",
        title: "Cavabsız",
    },
    {
        id: 4,
        icon: "/percen.svg",
        title: "Ümumi nəticə faizi",
    },
]

const ResultInformationData: ResultInformation[] = [
    {
        id: 1,
        count: 23,
        icon: "/success.svg",
        title: "düz",
        color: "#0DB02B",
    },
    {
        id: 2,
        count: 3,
        icon: "/close.svg",
        title: "səhv",
        color: "#FF2327",
    },
    {
        id: 3,
        count: 0,
        icon: "/radius.svg",
        title: "cavabsız",
        color: "#000000",
    },
    {
        id: 4,
        count: 85,
        icon: "/clipboard.svg",
        title: "%",
        color: "#407DF2",
    },
]

const Answers: React.FC = () => {
    return (
        <div className='answers-wrapper'>
            <div className="answers">
                <h1 className='title-main'>Test nəticəsi - <span>85%</span></h1>
                <div className="information-box">
                    <div className="item-field">
                        <span>Adı:</span>
                        <p>İlahə</p>
                    </div>
                    <div className="item-field">
                        <span>Soyadı:</span>
                        <p>Nəzərova</p>
                    </div>
                    <div className="item-field">
                        <span>Mövzu:</span>
                        <p>Test mövzusunun adı</p>
                    </div>
                    <div className="item-field">
                        <span>Tarix:</span>
                        <p>12 sentyabr 2024</p>
                    </div>
                    <div className="item-field">
                        <span>Bitirmə vaxtı:</span>
                        <p>Müddətsiz</p>
                    </div>
                </div>
                <div className="answer-card">
                    <span>Cavab kartı</span>
                    <div className="table-content">
                        <div className="left-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>1</th>
                                        <th>2</th>
                                        <th>3</th>
                                        <th>4</th>
                                        <th>5</th>
                                        <th>6</th>
                                        <th>7</th>
                                        <th>8</th>
                                        <th>9</th>
                                        <th>10</th>
                                        <th>11</th>
                                        <th>12</th>
                                        <th>13</th>
                                        <th>14</th>
                                        <th>15</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                    </tr>
                                    <tr>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                        <td>A</td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className="bottom-information-mini">
                                {ResultGeneralInformationData?.map((data: ResultGeneralInformation) => (
                                    <div key={data?.id} className='general-info-item'>
                                        <img src={data?.icon} alt={data?.title} />
                                        <p>{data?.title}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="other-buttons">
                                <ButtonComponent href='/suallar/suallara-bax' title='Suallara bax' class_name='show_questions' />
                                <ButtonComponent icon='/Refresh.svg' title='Yenidən başla' class_name='start_new' />
                            </div>
                        </div>
                        <div className="right-item">
                            <span className="result-title">
                                Nəticə
                            </span>
                            <div className="result-info">
                                {ResultInformationData?.map((ri: ResultInformation) => (
                                    <div key={ri?.id} className='result-info-item'>
                                        <img src={ri?.icon} alt={ri?.title} />
                                        <p style={{ color: ri?.color }}>{ri?.count} {ri?.title}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Answers