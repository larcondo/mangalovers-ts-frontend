import { gql } from "@apollo/client";

export const AUTHOR_FIELDS_COMPLETE = gql`
  fragment AuthorFieldsComplete on Author {
    writer
    illustrator
  }
`;

export const SERIES_FIELDS_COMPLETE = gql`
  ${AUTHOR_FIELDS_COMPLETE}
  fragment SeriesFieldsComplete on Series {
    id
    name
    publisher
    format
    urlcover
    volumeQty
    author {
      ...AuthorFieldsComplete
    }
  }
`;

export const SERIES_FIELDS_BASIC = gql`
  fragment SeriesFieldsBasic on Series {
    id
    name
    publisher
    format
  }
`;

export const SERIES_FIELDS_NO_AUTHOR = gql`
  fragment SeriesFieldsNoAuthor on Series {
    id
    name
    publisher
    format
    urlcover
    volumeQty
  }
`;

export const VOLUME_FIELDS_BASIC = gql`
  fragment VolumeFieldsBasic on Volume {
    id
    number
    title
    sinopsis
    urlcover
  }
`;

export const VOLUME_FIELDS_COMPLETE = gql`
  ${SERIES_FIELDS_COMPLETE}
  fragment VolumeFieldsComplete on Volume {
    id
    number
    title
    sinopsis
    urlcover
    series {
      ...SeriesFieldsComplete
    }
  }
`;

export const PAGINATION_FIELDS_COMPLETE = gql`
  fragment PaginationFieldsComplete on Pagination {
    page
    totalPages
    hasNextPage
    nextPage
    totalEntries
    offset
  }
`;

export const ALL_FRAGMENTS = {
  Series: {
    basic: SERIES_FIELDS_BASIC,
    complete: SERIES_FIELDS_COMPLETE,
    noAuthor: SERIES_FIELDS_NO_AUTHOR,
  },
  Volume: {
    basic: VOLUME_FIELDS_BASIC,
    complete: VOLUME_FIELDS_COMPLETE,
  },
  Pagination: {
    complete: PAGINATION_FIELDS_COMPLETE,
  }
}