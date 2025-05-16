import React from 'react'

interface Props {
    style?: React.CSSProperties;
    styleLoader?: React.CSSProperties;
}

const Loader: React.FC<Props> = ({ style, styleLoader }) => {
    return (
        <div className='loader-container' style={style}>
            <div className="loader" style={styleLoader}>
                <div className="justify-content-center jimu-primary-loading"></div>
            </div>
        </div>
    )
}

export default Loader