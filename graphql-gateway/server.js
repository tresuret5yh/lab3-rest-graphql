const { ApolloServer, gql } = require('apollo-server-express');
const express = require('express');
const axios = require('axios');

// Схема GraphQL
const typeDefs = gql`
  type Product {
    id: Int!
    name: String!
    price: Float!
  }

  type Order {
    id: Int!
    userId: Int!
    status: String!
    products: [Product!]!
  }

  type Query {
    ordersByUser(userId: Int!): [Order!]!
  }
`;

// Resolvers
const resolvers = {
  Order: {
    products: async (parent) => {
      // Получаем продукты по ID из Catalog Service
      const productPromises = parent.productIds.map(id =>
        axios.get(`http://localhost:4002/products/${id}`).then(res => res.data)
      );
      return Promise.all(productPromises);
    }
  },
  Query: {
    ordersByUser: async (_, { userId }) => {
      // Получаем заказы из Order Service
      const res = await axios.get(`http://localhost:4003/orders/${userId}`);
      return res.data;
    }
  }
};

async function startServer() {
  const app = express();

  const server = new ApolloServer({ typeDefs, resolvers });

  await server.start();
  server.applyMiddleware({ app, path: '/graphql' });

  app.listen(4000, () => {
    console.log(`GraphQL Gateway running at http://localhost:4000/graphql`);
  });
}

startServer();