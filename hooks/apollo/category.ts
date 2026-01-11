import { MutationResult } from '@apollo/client';
import { useEffect } from 'react';
import {  useGetCategoryLazyQuery } from '../../lib/generated/adminService';

  export function useLoadEntityById(id?: string) {
    const [query, state] = useGetCategoryLazyQuery({
      fetchPolicy: 'no-cache',
    });
    useEffect(() => {
      if (id) {
        query({
          variables: {
            id,
          },
        });
      }
    }, [id,query]);
    return state;
  }