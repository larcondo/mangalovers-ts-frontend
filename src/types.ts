export interface Author {
  writer?: string;
  illustrator: string;
}

export interface Series {
  id: string;
  name: string;
  publisher: string;
  author: Author;
  format: string;
  urlcover?: string;
  singleVolume: boolean;
  volumeQty: number;
}

export interface NewSeries {
  name: string;
  publisher: string;
  writer: string;
  illustrator: string;
  format: string;
  urlcover?: string;
  singleVolume: boolean;
  volumeQty: number;
}

export interface Pagination {
  page: number;
  totalPages: number;
  totalEntries?: number;
  offset: number;
  hasNextPage: boolean;
  nextPage: number | null;
}

export interface Volume {
  id: string;
  number: number;
  title?: string;
  sinopsis?: string;
  urlcover?: string;
  series: Series;
}

export interface VolumeSimple {
  id: string;
  number: number;
  title?: string;
  series: Series;
}

export interface NewVolume {
  seriesId: string;
  number: number;
  title?: string;
  sinopsis?: string;
  urlcover?: string;
}

export interface UserLogged {
  username: string;
  accessToken: string;
}

export type UserLoggedSimple = Omit<UserLogged, "accessToken">;

export interface UserSerie {
  id: string;
  userHasIt: boolean;
  series: Series;
}

export interface UserVolume {
  id: string;
  userHasIt: boolean;
  volume: Volume;
}

export interface UserSummary {
  seriesQty: number;
  volumeQty: number;
  lastVolumes: UserVolume[];
  lastSeries: UserSerie[];
}

export interface LoadedImage {
  preview: string;
  raw: File;
  name: string;
}