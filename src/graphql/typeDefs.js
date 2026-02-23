const { gql } = require("graphql-tag");

const typeDefs = gql`
type User {
  id: ID!
  username: String!
  email: String!
}

type Employee {
  id: ID!
  first_name: String!
  last_name: String!
  email: String!
  gender: String!
  designation: String!
  salary: Float!
  date_of_joining: String!
  department: String!
  employee_photo: String
}

type AuthResponse {
  message: String!
  token: String
  user: User
}

type EmployeeResponse {
  message: String!
  employee: Employee
}

type Query {
  health: String!
  login(email: String!, password: String!): AuthResponse
  getAllEmployees: [Employee!]!
  searchEmployeeByEid(eid: ID!): Employee
  searchEmployeesByDesignationOrDepartment(keyword: String!): [Employee!]!
}

type Mutation {
  signup(username: String!, email: String!, password: String!): AuthResponse

  addEmployee(
    first_name: String!
    last_name: String!
    email: String!
    gender: String!
    designation: String!
    salary: Float!
    date_of_joining: String!
    department: String!
    employee_photo: String
  ): EmployeeResponse

  updateEmployee(
    eid: ID!
    first_name: String
    last_name: String
    email: String
    gender: String
    designation: String
    salary: Float
    date_of_joining: String
    department: String
    employee_photo: String
  ): EmployeeResponse

  deleteEmployee(eid: ID!): EmployeeResponse
}
`;

module.exports = { typeDefs };