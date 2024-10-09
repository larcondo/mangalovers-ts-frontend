import { gql } from "@apollo/client";

export const ALL_SERIES = gql`
  query AllSeries {
    seriesQty
    allSeries {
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
  }
`;

export const ALL_VOLUMES = gql`
  query AllVolumes {
    volumeQty
    allVolumes {
      id
      series {
        name
      }
      number
      title
    }
  }
`;