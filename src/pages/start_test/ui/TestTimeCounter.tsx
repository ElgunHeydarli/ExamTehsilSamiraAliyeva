import React, { useEffect, useState } from 'react';

type Props = {
    time: string;
    onFinish?: () => void;
    testId: string | number;
};

const parseTimeToSeconds = (timeStr: string): number => {
    const hourMatch = timeStr.match(/(\d+)\s*saat/);
    const minMatch = timeStr.match(/(\d+)\s*(dəqiqə|minut)/);
    const secMatch = timeStr.match(/(\d+)\s*saniyə/);

    const hours = hourMatch ? parseInt(hourMatch[1]) : 0;
    const minutes = minMatch ? parseInt(minMatch[1]) : 0;
    const seconds = secMatch ? parseInt(secMatch[1]) : 0;

    return hours * 3600 + minutes * 60 + seconds;
};

const formatSeconds = (totalSeconds: number): string => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const hStr = hours > 0 ? `${hours} saat ` : '';
    const mStr = minutes > 0 ? `${minutes} dəqiqə ` : '';
    const sStr = `${seconds} saniyə`;

    return `${hStr}${mStr}${sStr}`;
};

const TestTimeCounter: React.FC<Props> = ({ time, onFinish, testId }) => {
    const totalTime = parseTimeToSeconds(time);
    const localStorageKey = `test-timer-${testId}`;
    const [secondsLeft, setSecondsLeft] = useState<number>(totalTime);

    useEffect(() => {
        const stored = localStorage.getItem(localStorageKey);
        let startTime: number;

        if (stored) {
            startTime = parseInt(stored, 10);
        } else {
            startTime = Date.now();
            localStorage.setItem(localStorageKey, startTime.toString());
        }

        const interval = setInterval(() => {
            const now = Date.now();
            const elapsedSeconds = Math.floor((now - startTime) / 1000);
            const remaining = totalTime - elapsedSeconds;

            if (remaining <= 0) {
                setSecondsLeft(0);
                clearInterval(interval);
                localStorage.removeItem(localStorageKey);
                if (onFinish) onFinish();
            } else {
                setSecondsLeft(remaining);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [totalTime, localStorageKey, onFinish]);

    return (
        <section className='test-time-counter-ui time-is-started'>
            <p className='time-title'>{formatSeconds(secondsLeft)}</p>
        </section>
    );
};

export default TestTimeCounter;
