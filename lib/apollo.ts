import {
    ApolloClient,
    InMemoryCache,
    HttpLink,
    from,
    ApolloLink, split
  } from "@apollo/client";
  import { setContext } from "@apollo/client/link/context";
  import { onError } from "@apollo/client/link/error";
import { UserTokenWithData, getTokens } from "./auth";
import QueueLink from "./middlewares/QueueLink";
import { GetNewRefreshToken } from "./auth";
// import { useAppSelector } from "../hooks/useAppDispatch";

export default function createApolloClient(
  setTokens: (tokens: UserTokenWithData) => void,
  logout: () => void,
) {
  const queueLink = new QueueLink();
  
  const httpLink = new HttpLink({
    uri: "https://shoppylife-api.sourcenetsoft.com/graphql"
  });

  
  const authLink = setContext(async (req, { headers }) => {
    const { accessToken, refreshToken }= getTokens();
    // let appliedAccessToken: string;

    // if (accessToken && refreshToken) {
    //   appliedAccessToken = accessToken;

    //   const now = Math.round(+new Date() / 1000);
    //   if (expiredAccessTokenAt) {
    //     const expiredAt = expiredAccessTokenAt ? Number(expiredAccessTokenAt) : 60;

    //     if(expiredAt==null){
    //       logout();
    //     }

    //     if (now >= +expiredAt - 60) {
    //       logout();
    //       if (!queueLink.isOn()) {
    //         queueLink.on();
    //         const newToken = await GetNewRefreshToken(accessToken, refreshToken);
    //         setTokens(newToken.userRefreshToken);
    //         appliedAccessToken = newToken.userRefreshToken.accessToken;
    //         queueLink.off();
    //       }
    //     } else if (now >= +expiredRefreshTokenAt - 60) {
    //       logout();
    //     }
    //   }      
    // }

    return {
      headers: {
        ...headers,
        authorization: accessToken ? `Bearer ${accessToken}` : '',
        // authorization: appliedAccessToken ? `Bearer ${appliedAccessToken}` : null,
        //...(appliedAccessToken ? { authorization: `Bearer ${appliedAccessToken}` } : {}),
      }
    };
  });
  
  const errorLink = onError(({ graphQLErrors, networkError }) => {
    if (graphQLErrors)
      graphQLErrors.forEach(({ message, locations, path }) =>
        console.log(
          `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`,
        ),
      );
  
    if (networkError) console.log(`[Network error]: ${networkError}`);
  });

  const loggerLink = new ApolloLink((operation, forward) => {
    return forward(operation).map((result) => {
      console.info("response", result?.data);
      return result;
    });
  });

  // const terminalLink = httpLink.concat(loggerLink)

  const link =
  typeof window === 'undefined'
    ? from([authLink, queueLink, httpLink])
    : from([authLink, queueLink, errorLink, httpLink]);

  const client = new ApolloClient({
    link:link,
    cache: new InMemoryCache()
  });

  return client;

}