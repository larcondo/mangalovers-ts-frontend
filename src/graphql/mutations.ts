import { gql } from "@apollo/client";
import { ALL_FRAGMENTS } from "./fragments";

export const ADD_SERIE = gql`
  ${ALL_FRAGMENTS.Series.complete}
  mutation AddSerie(
    $name: String!,
    $publisherId: ID!,
    $printFormatId: ID!,
    $writerId: ID!,
    $illustratorId: ID!,
    $urlCover: String,
    $isSingleVolume: Boolean
  ) {
    addSerie(
      name: $name,
      publisherId: $publisherId,
      printFormatId: $printFormatId,
      writerId: $writerId,
      illustratorId: $illustratorId,
      urlCover: $urlCover,
      isSingleVolume: $isSingleVolume
    ) {
      ...SeriesFieldsComplete
    }
}
`;

export const ADD_VOLUME = gql`
  ${ALL_FRAGMENTS.Volume.complete}
  mutation AddVolume(
    $number: Int!,
    $seriesId: ID!,
    $title: String,
    $urlCover: String,
    $synopsis: String,
    $publicationDate: Date
  ) {
    addVolume(
      number: $number,
      seriesId: $seriesId,
      title: $title,
      urlCover: $urlCover,
      synopsis: $synopsis,
      publicationDate: $publicationDate
    ) {
      ...VolumeFieldsComplete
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
  ${ALL_FRAGMENTS.Volume.complete}
  mutation UserAddVolume($volumeId: ID!) {
    userAddVolume(volumeId: $volumeId) {
      id
      volume {
        ...VolumeFieldsComplete
      }
    }
  }
`;

export const USER_REMOVE_VOLUME = gql`
  mutation UserRemoveVolume($volumeId: ID!) {
    userRemoveVolume(volumeId: $volumeId)
  }
`;

export const USER_TOGGLE_READ = gql`
  ${ALL_FRAGMENTS.Volume.complete}
  mutation UserToggleVolume($volumeId: ID!) {
    userToggleVolume(volumeId: $volumeId) {
      id
      volume {
        ...VolumeFieldsComplete
      }
    }
  }
`;