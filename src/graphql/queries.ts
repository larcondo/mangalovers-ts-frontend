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
      userHasIt
      series {
        ...SeriesFieldsNoAuthor
      }
    }
  }
`;

export const USER_VOLUMES = gql`
  ${ALL_FRAGMENTS.Volume.complete}
  query UserVolumes($volumeId: String!) {
    userVolumes(volumeId: $volumeId) {
      id
      userHasIt
      volume {
        ...VolumeFieldsComplete
      }
    }
  }
`;

export const USER_VOLUMES_BY_ID = gql`
  ${ALL_FRAGMENTS.Volume.complete}
  query UserVolumesById($volumeId: String!) {
    userVolumes(volumeId: $volumeId) {
      id
      userHasIt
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
        userHasIt
        volume {
          ...VolumeFieldsBasic
          series {
            name
          }
        }
      }
      lastSeries {
        id
        userHasIt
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
  query SeriesDetails($seriesId: String!) {
    seriesDetails(seriesId: $seriesId) {
      ...SeriesFieldsComplete
    }
    volumesBySeries(seriesId: $seriesId) {
      ...VolumeFieldsComplete
    }
  }
`

export const VOLUME_DETAILS = gql`
  ${ALL_FRAGMENTS.Volume.basic}
  ${ALL_FRAGMENTS.Series.basic}
  query VolumeDetails($volumeId: String!) {
    volumeDetails(volumeId: $volumeId) {
      ...VolumeFieldsBasic
      series {
        ...SeriesFieldsBasic
      }
    }
  }
`;