export interface Artist {
  name: string;
}

export interface Publisher {
  name: string;
}

export interface PrintFormat {
  name: string;
  description?: string;
}

export interface Author {
  writer: Artist;
  illustrator: Artist;
}

export interface Series {
  id: string;
  name: string;
  publisher: Publisher;
  author: Author;
  printFormat: PrintFormat;
  urlCover?: string;
  isSingleVolume: boolean;
}

export interface NewSeries {
  name: string;
  publisherId: string;
  writerId: string;
  illustratorId: string;
  printFormatId: string;
  urlCover?: string;
  isSingleVolume: boolean;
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
  synopsis?: string;
  urlCover?: string;
  publicationDate?: Date;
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
  synopsis?: string;
  urlCover?: string;
  publicationDate?: Date;
}

export interface Credentials {
  username: string;
  password: string;
}

export interface UserLogged {
  username: string;
  accessToken: string;
}

export type UserLoggedSimple = Omit<UserLogged, "accessToken">;

export interface UserSerie {
  id: string;
  // userHasIt: boolean;
  series: Series;
}

export interface UserVolume {
  id: string;
  // userHasIt: boolean;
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

export type SearchResults = {
  id: string;
  name: string;
};
