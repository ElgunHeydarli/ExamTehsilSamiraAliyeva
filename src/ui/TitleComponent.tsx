import React from 'react'

type Props = {
    title: string;
    customStyle?: React.CSSProperties;
    mutation?: boolean;
}

const TitleComponent: React.FC<Props> = ({ customStyle, title, mutation = false }) => {
    return (
        mutation ? (
            <h1 className='title-component-ui' style={customStyle}>{title}</h1>
        ) : (
            <h2 className='title-component-ui' style={customStyle}>{title}</h2>
        )
    )
}

export default TitleComponent