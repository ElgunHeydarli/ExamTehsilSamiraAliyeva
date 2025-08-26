import React from 'react';
import useGetRequest from '../../../../api/customRequest';
import { VideoType } from '../../../../api/types/examinners/videolessons';

export interface FilesInner {
  id: number;
  file_url: string;
  title: string;
}

export interface FilesTypeIntPrep {
  id: number;
  title: string;
  files: FilesInner[];
}

export interface VideoFileType {
  thumbnail: string;
  id: number;
  video_url: string;
  title: string;
  date: string;
  video_type: VideoType;
}

export const useInterviewPreparations = (slug: string) => {
  const {
    innerData: InterviewPrepData,
    dataLoading: InterviewPrepLoading,
    hasInvalidateQuery: InvalidateIntPrep,
  } = useGetRequest<any>(
    `subcategory/${slug}/interviewPreparations`,
    'interview_prep_key',
    true,
  );

  const videos = React.useMemo(() => {
    return (
      (InterviewPrepData &&
        InterviewPrepData?.length > 0 &&
        InterviewPrepData?.find((item: any) => {
          return item?.type === 1;
        })?.items) ||
      []
    );
  }, [InterviewPrepData]);

  const files: FilesTypeIntPrep = React.useMemo(() => {
    return (
      (InterviewPrepData &&
        InterviewPrepData?.length > 0 &&
        InterviewPrepData?.find((item: any) => item?.type === 2)?.items[0]) ||
      []
    );
  }, [InterviewPrepData]);

  return {
    InterviewPrepLoading,
    InvalidateIntPrep,
    videos,
    InterviewPrepData,
    files,
  };
};
