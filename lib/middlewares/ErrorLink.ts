// import { onError } from 'apollo-link-error';
import { onError } from "@apollo/client/link/error";
import { GraphQLError } from 'graphql';
import { ApolloError } from '@apollo/client';
import { flatten } from '../';
// import i18n from 'i18next';

export const ErrorParser = (codes: string[]): (string | any[])[] => {
  // #: a delimiter for additional information
  // ~: a delimiter for range
  // .: a delimiter for error chaining

  return codes.map((code) => {
    const t = code.split('#');
    if (/(?=#)*(?=~)/gi.test(code) && t.length > 1) {
      const l = t[1].split('~');
      // return i18n.t(t[0], {
      //   val1: l[0],
      //   val2: l.length > 1 ? l[1] : null,
      // });
    }

    if (/(?=#)*(?=\.)/gi.test(code) && t.length > 1) {
      const msg = [];
      msg.push(t[0]);
      msg.push(t[1].split('.').map((m) => m));

      return msg;
    }

    return t[0];
  });
};

export const GetErrorCodes = (err: ApolloError): string[] => {
  return flatten(err.graphQLErrors.map((error: any) => ErrorParser(error.errorCodes)));
};

export const GetErrorCodesFromGraphQLError = (err: GraphQLError[]): string[] => {
  return flatten(err.map((error: any) => ErrorParser(error.errorCodes)));
};

export const GetFirstErrorCode = (err: ApolloError | GraphQLError[]) => {
  if (!err) return;

  let errorCodes;
  if (err instanceof ApolloError) {
    errorCodes = GetErrorCodes(err);
  } else {
    errorCodes = GetErrorCodesFromGraphQLError(err);
  }

  return errorCodes.length > 0 ? errorCodes[0] : null;
};

type ValidationErrorItem = {
  property: string;
  constraints?: Record<string, string>;
};

type GraphQLException = {
  status?: number;
  message?: string;
  validationErrors?: ValidationErrorItem[];
  response?: {
    message?: string[] | ValidationErrorItem[];
    error?: string;
    statusCode?: number;
  };
};


type GraphQLErrorExtensions = {
  code?: string;
  exception?: {
    status?: number;
    message?: string;
  };
};

type GraphQLErrorLike = {
  message: string;
  locations?: readonly any[];
  path?: readonly (string | number)[];
  extensions?: GraphQLErrorExtensions;
};

function hasGraphQLErrors(
  response: unknown,
): response is { errors: GraphQLError[] } {
  return (
    typeof response === 'object' &&
    response !== null &&
    'errors' in response &&
    Array.isArray((response as any).errors)
  );
}

const ErrorHandler = (
  {
    graphQLErrors,
    networkError,
    response,
  }: {
    graphQLErrors?: GraphQLErrorLike[];
    networkError?: unknown;
    response?: unknown;
  },
  handleIfTokenError: () => void,
) => {
  if (graphQLErrors) {
    let errorCodes: Array<string[]> = [];

    graphQLErrors.map(({ message, locations, path, extensions }, index) => {
        const { exception } = extensions as {
          code?: string;
          exception?: GraphQLException;
        };
      // const { code, exception } = extensions ? extensions;
      if (['BAD_TOKEN', 'TOKEN_EXPIRED', 'UNAUTHORIZED'].includes(message)) {
        handleIfTokenError && handleIfTokenError();
      } else if (message === 'VALIDATION_FAILED') {
        // const { validationErrors } = exception ? exception : {};

        // validationErrors?.map((validationError: any) => {
        //   const { constraints }: { [key: string]: string } = validationError;
        //   errorCodes.push(Object.values(constraints));
        // });

        // errorCodes = flatten(errorCodes);
      } else {
        errorCodes = [[message]];
      }

      if (hasGraphQLErrors(response)) {
        const resErrors: GraphQLError[] = response.errors;
        if (resErrors?.length > 0) {
          // resErrors[index]['errorCodes'] = errorCodes;
        }
      }
    });
  }

  if (networkError) {
    // Show error
    console.log(`[Network error]: ${networkError}`);
  }
};

type ErrorHandlerType = {
  handleIfTokenError: () => void;
};

const errorHandler = ({ handleIfTokenError }: ErrorHandlerType) => {
  return onError((err: any) => ErrorHandler(err, handleIfTokenError));
};

export default errorHandler;