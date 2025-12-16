import { gql } from "@apollo/client";
import { ALL_FRAGMENTS } from "./fragments";

export const ADD_SERIE = gql`
  ${ALL_FRAGMENTS.Series.basic}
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
      ...SeriesFieldsBasic
    }
  }
`;

export const CREATE_VOLUME = gql`
  ${ALL_FRAGMENTS.Volume.complete}
  mutation AddVolume(
    $number: Int!,
    $seriesId: String!,
    $title: String,
    $sinopsis: String,
    $urlcover: String
  ) {
    addVolume(
      number: $number,
      seriesId: $seriesId,
      title: $title,
      sinopsis: $sinopsis,
      urlcover: $urlcover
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
  mutation UserRemoveVolume($volumeId: String!) {
    userRemoveVolume(volumeId: $volumeId)
  }
`;

export const USER_TOGGLE_READ = gql`
  ${ALL_FRAGMENTS.Volume.complete}
  mutation UserToggleVolume($volumeId: String!) {
    userToggleVolume(volumeId: $volumeId) {
      id
      userHasIt
      volume {
        ...VolumeFieldsComplete
      }
    }
  }
`;