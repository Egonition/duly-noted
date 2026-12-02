import { GraphQLError } from "graphql";
import { NoteValidationError, NoteNotFoundError } from "../errors/noteErrors.js";

export function withGraphQLErrors(resolver) {
    return async (...args) => {
        try {
            return await resolver(...args);
        } catch (error) {
            if (error instanceof NoteValidationError) {
                throw new GraphQLError(error.message, {
                    extensions: { code: "BAD_USER_INPUT" },
                });
            }
            if (error instanceof NoteNotFoundError) {
                throw new GraphQLError(error.message, {
                    extensions: { code: "NOT_FOUND" },
                });
            }
            console.error("Unexpected note API failure:", error);
            throw new GraphQLError("An unexpected server error occurred.", {
                extensions: { code: "INTERNAL_SERVER_ERROR" },
            });
        }
    };
}
