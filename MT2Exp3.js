/*Setup basic GrapgQL API using or express.graphql */
const express = require('express');
const { createHandler } = require('graphql-http/lib/use/express');
const { buildSchema } = require('graphql');

// 1. Define the GraphQL schema
const schema = buildSchema(`
  type Query {
    hello: String
    greet(name: String!): String
  }
`);

// 2. Define the resolvers
const root = {
  hello: () => {
    return 'Hello world!';
  },
  greet: ({ name }) => {
    return `Hello, ${name}!`;
  },
};

const app = express();

// 3. Mount the GraphQL API endpoint
app.all(
  '/graphql',
  createHandler({
    schema: schema,
    rootValue: root,
  })
);

// 4. Start the server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
