import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { readFile } from "node:fs/promises";
import resolvers from "./graphql/resolvers.js";
import { initializeStorage } from "./storage/initializeStorage.js";

await initializeStorage();

const typeDefs = await readFile(
    new URL("./graphql/schema.graphql", import.meta.url),
    "utf-8"
);

const server = new ApolloServer({
    typeDefs,
    resolvers,
    includeStacktraceInErrorResponses: false,
});

const { url } = await startStandaloneServer(server, {
    listen: {
        port: 3030,
        host: "127.0.0.1",
    },
});

console.log(`Server running at ${url}`);
