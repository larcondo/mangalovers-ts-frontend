import { gql } from "@apollo/client";

export const ALL_SERIES = gql`
  query AllSeries($page: Int) {
    seriesQty
    allSeries(page: $page) {
      id
      name
      publisher
      format
      volumeQty
      urlcover
      author {
        writer
        illustrator
      }
    }
    seriesPagination(page: $page) {
      page
      totalPages
      hasNextPage
      nextPage
      totalEntries
      offset
    }
  }
`;

export const ALL_VOLUMES = gql`
  query AllVolumes {
    volumeQty
    allVolumes {
      id
      number
      title
      sinopsis
      title
      urlcover
      series {
        name
      }
    }
  }
`;

export const USER_SERIES = gql`
  query UserSeries {
  userSeries {
    id
    userHasIt
    series {
      id
      name
      format
      publisher
      urlcover
      volumeQty
    }
  }
}
`;

export const USER_VOLUMES = gql`
  query UserVolumes {
    userVolumes {
      id
      userHasIt
      volume {
        id
        number
        sinopsis
        title
        urlcover
        series {
          name
        }
      }
    }
  }
`;

export const USER_SUMMARY = gql`
  query UserSummary {
    userSummary {
      seriesQty
      volumeQty
      lastVolumes {
        id
        userHasIt
        volume {
          id
          number
          sinopsis
          title
          urlcover
          series {
            name
          }
        }
      }
      lastSeries {
        id
        userHasIt
        series {
          id
          name
          format
          publisher
          urlcover
          volumeQty
        }
      }
    }
  }
`;

export const SERIES_DETAILS = gql`
  query SeriesDetails($seriesId: String!) {
    seriesDetails(seriesId: $seriesId) {
      id
      name
      publisher
      format
      urlcover
      volumeQty
      author {
        illustrator
        writer
      }
    }
    volumesBySeries(seriesId: $seriesId) {
      id
      number
      series {
        name
      }
      title
      sinopsis
      urlcover
    }
  }
`

export const VOLUME_DETAILS_WITH_AUTH = gql`
  query UserVolumes($volumeId: String!) {
    userVolumes(volumeId: $volumeId) {
      id
      userHasIt
      volume {
        id
        number
        sinopsis
        title
        urlcover
        series {
          name
          id
          format
          publisher
          urlcover
          volumeQty
          author {
            illustrator
            writer
          }
        }
      }
    }
    volumeDetails(volumeId: $volumeId) {
      id
      number
      series {
        id
        name
        format
        publisher
      }
      sinopsis
      title
      urlcover
    }
  }
`;

export const VOLUME_DETAILS = gql`
  query VolumeDetails($volumeId: String!) {
    volumeDetails(volumeId: $volumeId) {
      id
      number
      series {
        id
        name
        format
        publisher
      }
      sinopsis
      title
      urlcover
    }
  }
`;