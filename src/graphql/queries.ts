import { gql } from "@apollo/client";

export const ALL_SERIES = gql`
  query AllSeries {
    seriesQty
    allSeries {
      id
      name
      publisher
      format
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