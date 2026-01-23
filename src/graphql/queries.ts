import { gql } from "@apollo/client";
import { ALL_FRAGMENTS } from "./fragments";

export const ALL_SERIES = gql`
  ${ALL_FRAGMENTS.Series.complete}
  ${ALL_FRAGMENTS.Pagination.complete}
  query AllSeries($page: Int) {
    seriesQty
    allSeries(page: $page) {
      ...SeriesFieldsComplete
    }
    seriesPagination(page: $page) {
      ...PaginationFieldsComplete
    }
  }
`;

export const ALL_VOLUMES = gql`
  ${ALL_FRAGMENTS.Volume.complete}
  query AllVolumes {
    volumeQty
    allVolumes {
      ...VolumeFieldsComplete
    }
  }
`;

export const USER_SERIES = gql`
  ${ALL_FRAGMENTS.Series.noAuthor}
  query UserSeries {
    userSeries {
      id
      series {
        ...SeriesFieldsNoAuthor
      }
    }
  }
`;

export const USER_VOLUMES = gql`
  ${ALL_FRAGMENTS.Volume.complete}
  query UserVolumes($seriesId: ID!) {
    userVolumes(seriesId: $seriesId) {
      id
      volume {
        ...VolumeFieldsComplete
      }
    }
  }
`;

export const USER_VOLUMES_BY_ID = gql`
  ${ALL_FRAGMENTS.Volume.complete}
  query UserVolumesById($volumeId: ID!) {
    userVolumes(volumeId: $volumeId) {
      id
      volume {
        ...VolumeFieldsComplete
      }
    }
  }
`;

export const USER_SUMMARY = gql`
  ${ALL_FRAGMENTS.Volume.basic}
  ${ALL_FRAGMENTS.Series.noAuthor}
  query UserSummary {
    userSummary {
      seriesQty
      volumeQty
      lastVolumes {
        id
        volume {
          ...VolumeFieldsBasic
          series {
            name
          }
        }
      }
      lastSeries {
        id
        series {
          ...SeriesFieldsNoAuthor
        }
      }
    }
  }
`;

export const SERIES_DETAILS = gql`
  ${ALL_FRAGMENTS.Series.complete}
  ${ALL_FRAGMENTS.Volume.complete}
  query SeriesDetails($seriesId: ID!) {
    seriesDetails(seriesId: $seriesId) {
      ...SeriesFieldsComplete
    }
    volumesBySeries(seriesId: $seriesId) {
      ...VolumeFieldsComplete
    }
  }
`;

export const VOLUME_DETAILS = gql`
  ${ALL_FRAGMENTS.Volume.basic}
  ${ALL_FRAGMENTS.Series.basic}
  query VolumeDetails($volumeId: ID!) {
    volumeDetails(volumeId: $volumeId) {
      ...VolumeFieldsBasic
      series {
        ...SeriesFieldsBasic
      }
    }
  }
`;

export const SEARCH_SERIES = gql`
  query SearchSeries($query: String!) {
    searchSeries(query: $query) {
      id
      name
    }
  }
`;

export const SEARCH_ARTISTS = gql`
  query SearchArtists($query: String!) {
    searchArtists(query: $query) {
      id
      name
    }
  }
`;

export const SEARCH_PUBLISHERS = gql`
  query SearchPublishers($query: String!) {
    searchPublishers(query: $query) {
      id
      name
    }
  }
`;

export const SEARCH_PRINT_FORMATS = gql`
  query SearchPrintFormats($query: String!) {
    searchPrintFormats(query: $query) {
      id
      name
    }
  }
`;