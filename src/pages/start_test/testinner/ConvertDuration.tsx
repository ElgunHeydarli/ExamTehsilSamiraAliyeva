export const formatSecondsToReadableTime = (totalSeconds: number): string => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts: string[] = [];

  if (hours > 0) parts.push(`${hours} saat`);
  if (minutes > 0) parts.push(`${minutes} dəqiqə`);
  if (seconds > 0 || parts.length === 0) parts.push(`${seconds} saniyə`);

  return parts.join(' ');
};
