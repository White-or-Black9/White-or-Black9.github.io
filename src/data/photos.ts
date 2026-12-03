import photoData from './photos.json';

export const photoGroups = ['日常', '校园', '旅行', '朋友', '随拍'] as const;

interface Photo {
  src: string;
  title: string;
  date: string;
  group: string;
}

export const photos: Photo[] = photoData;
