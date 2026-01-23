import {
  Pagination,
  Series,
  UserLogged,
  UserSerie,
  UserSummary,
  UserVolume,
  Volume,
  SearchResults,
} from "@/types";

// QUERIES
export interface AllSeriesResponse {
  seriesQty: number;
  allSeries: Series[];
  seriesPagination: Pagination;
}

export interface AllSeriesVar {
  page: number;
}

export interface AllVolumesResponse {
  volumeQty: number;
  allVolumes: Volume[];
}

export interface UserSeriesResponse {
  userSeries: UserSerie[];
}

export interface UserVolumesResponse {
  userVolumes: UserVolume[];
}

export interface UserVolumesByIdResponse {
  userVolumes: UserVolume[];
}

export interface UserSummaryResponse {
  userSummary: UserSummary;
}

export interface SeriesDetailsResponse {
  seriesDetails: Series;
  volumesBySeries: Volume[];
}

export interface VolumeDetailsResponse {
  volumeDetails: Volume;
}

export interface VolumeDetailsWithAuthResponse {
  userVolumes: UserVolume[];
  volumeDetails: Volume;
}

export interface SearchVar {
  query: string;
}

export interface SearchSeriesResponse {
  searchSeries: SearchResults[];
}

export interface SearchArtistsResponse {
  searchArtists: SearchResults[];
}

export interface SearchPublishersResponse {
  searchPublishers: SearchResults[];
}

export interface SearchPrintFormatsResponse {
  searchPrintFormats: SearchResults[];
}

// MUTATION
export interface AddSerieResponse {
  addSerie: Series;
}

export interface CreateVolumeResponse {
  addVolume: Volume;
}

export interface LoginResponse {
  login: UserLogged;
}

export interface LoginVar {
  username: string;
  password: string;
}

export interface UserAddVolumeResponse {
  userAddVolume: UserVolume;
}

export interface UserRemoveVolumeResponse {
  userRemoveVolume: string;
}

export interface UserToggleReadResponse {
  userToggleVolume: UserVolume;
}
