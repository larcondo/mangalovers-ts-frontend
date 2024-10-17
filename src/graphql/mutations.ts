import { gql } from "@apollo/client";

export const ADD_SERIE = gql`
  mutation AddSerie(
    $name: String!,
    $publisher: String!,
    $format: String!,
    $volumeQty: Int,
    $writer: String,
    $illustrator: String
  ) {
    addSerie(
      name: $name,
      publisher: $publisher,
      format: $format,
      volumeQty: $volumeQty,
      writer: $writer,
      illustrator: $illustrator
    ) {
      id
      name
      publisher
      format
    }
  }
`;

export const LOGIN = gql`
  mutation Login($username: String!, $password: String!) {
    login(
      username: $username,
      password: $password
    ) {
      accessToken
      username
    }
  }
`;

export const USER_ADD_VOLUME = gql`
  mutation UserAddVolume($volumeId: String!) {
    userAddVolume(volumeId: $volumeId) {
      id
      userHasIt
      volume {
        number
        series {
          name
        }
      }
    }
  }
`;

export const USER_REMOVE_VOLUME = gql`
  mutation UserRemoveVolume($volumeId: String!) {
    userRemoveVolume(volumeId: $volumeId)
  }
`;

export const USER_TOGGLE_READ = gql`
  mutation UserToggleVolume($volumeId: String!) {
    userToggleVolume(volumeId: $volumeId) {
      id
      userHasIt
      volume {
        number
        series {
          name
        }
      }
    }
  }
`;