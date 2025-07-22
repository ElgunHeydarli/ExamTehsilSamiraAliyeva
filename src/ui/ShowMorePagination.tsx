import React from 'react';

type Props = {
    title: string;
    customStyle?: React.CSSProperties;
    initialValue: number;
    counterValue: number;
    dataLength: number | null;
    setNext: React.Dispatch<React.SetStateAction<number>>;
    next: number;
}

const ShowMorePagination: React.FC<Props> = ({
    title,
    counterValue,
    customStyle,
    dataLength,
    setNext,
    next
}) => {
    const handleMore = () => {
        setNext((prev) => prev + counterValue);
    }

    return (
        dataLength && next && dataLength >= next ? (
            <div className='ShowMorePagination-wrapper'>
                <button
                    type='button'
                    className='button'
                    style={customStyle}
                    onClick={handleMore}
                >
                    {title}
                </button>
            </div>
        ) : null
    )
}

export default ShowMorePagination;
