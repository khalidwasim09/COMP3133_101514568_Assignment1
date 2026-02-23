const { gql } = require("graphql-tag");

const typeDefs = gql`

type User {
  id: ID!
  username: String!
  email: String!
}

type AuthResponse {
  message: String!
  token: String
  user: User
}

type Query {
  health: String!
  login(email: String!, password: String!): AuthResponse
}

type Mutation {
  signup(username: String!, email: String!, password: String!): AuthResponse
}

`;

module.exports = { typeDefs };