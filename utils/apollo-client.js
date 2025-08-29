import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { WebSocketLink } from "@apollo/client/link/ws";
import { SubscriptionClient } from "subscriptions-transport-ws";

const headers = {
  "x-hasura-admin-secret": process.env.HASURA_ADMIN_SECRET || "",
  "content-type": "application/json",
};

const URL = process.env.NEXT_PUBLIC_HASURA_GRAPHQL_URL || "https://healthy-frog-18.hasura.app/v1/graphql";
const URI = process.env.NEXT_PUBLIC_HASURA_WS_URL || "wss://healthy-frog-18.hasura.app/v1/graphql";

const createHttpLink = () => {
  const httpLink = new HttpLink({
    uri: URL,
    credentials: "include",
    headers,
  });
  return httpLink;
};

const createWSLink = () => {
  return new WebSocketLink(
    new SubscriptionClient(URI, {
      lazy: true,
      reconnect: true,
      connectionParams: {
        headers,
      },
    })
  );
};

/**
 * Creates and configures an Apollo Client instance with HTTP and WebSocket links
 * Automatically chooses the appropriate link based on environment (SSR vs client-side)
 * @returns {ApolloClient} Configured Apollo Client instance
 */
export function createApolloClient() {
  const ssrMode = typeof window === "undefined";
  let link;
  if (ssrMode) {
    link = createHttpLink();
  } else {
    link = createWSLink();
  }
  return new ApolloClient({
    ssrMode,
    link,
    cache: new InMemoryCache({
      typePolicies: {
        Query: {
          fields: {
            posts: {
              keyArgs: ["order_by", "where"],
              merge(existing, incoming, { args: { offset = 0 } }) {
                const merged = existing ? existing.slice(0) : [];
                for (let i = 0; i < incoming.length; ++i) {
                  merged[offset + i] = incoming[i];
                }
                return merged;
              },
            },
          },
        },
      },
    }),
  });
}
