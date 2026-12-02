import { InMemoryCache } from "@apollo/client";

export function createNoteCache() {
    return new InMemoryCache({
        typePolicies: {
            Query: {
                fields: {
                    notes: {
                        merge: false,
                    },
                },
            },
        },
    });
}