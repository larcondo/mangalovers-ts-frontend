import { gql } from "@apollo/client";

export const AUTHOR_FIELDS_COMPLETE = gql`
  fragment AuthorFieldsComplete on Author {
    writer {
      name
    }
    illustrator {
      name
    }
  }
`;

export const SERIES_FIELDS_COMPLETE = gql`
  ${AUTHOR_FIELDS_COMPLETE}
  fragment SeriesFieldsComplete on Series {
    id
    name
    publisher {
      name
    }
    printFormat {
      name
    }
    urlCover
    isSingleVolume
    author {
      ...AuthorFieldsComplete
    }
  }
`;

export const SERIES_FIELDS_BASIC = gql`
  fragment SeriesFieldsBasic on Series {
    id
    name
    publisher {
      name
    }
    printFormat {
      name
    }
  }
`;

export const SERIES_FIELDS_NO_AUTHOR = gql`
  fragment SeriesFieldsNoAuthor on Series {
    id
    name
    publisher {
      name
    }
    printFormat {
      name
    }
    urlCover
    isSingleVolume
  }
`;

export const VOLUME_FIELDS_BASIC = gql`
  fragment VolumeFieldsBasic on Volume {
    id
    number
    title
    synopsis
    urlCover
    publicationDate
  }
`;

export const VOLUME_FIELDS_COMPLETE = gql`
  fragment VolumeFieldsComplete on Volume {
    id
    number
    title
    synopsis
    urlCover
    publicationDate
    series {
      name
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
  },
};
