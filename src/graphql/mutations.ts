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