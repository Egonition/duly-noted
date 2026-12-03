import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { readFile } from "node:fs/promises";
import resolvers from "./graphql/resolvers.js";
import { initializeStorage } from "./storage/initializeStorage.js";

const host = process.env.SERVER_HOST?.trim() || "127.0.0.1";
const port = Number(process.env.SERVER_PORT?.trim() || "3030");

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SERVER_PORT must be an integer between 1 and 65535.");
}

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
        port,
        host,
    },
});

console.log(`Server running at ${url}`);
