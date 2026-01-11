import { MutationResult } from '@apollo/client';
import { useEffect } from 'react';
import { Product, GetAllCategoriesDocument, GetAllCategoriesQuery, 
    ProductFilter, CreateProductInput, 
    GetAllCategoriesQueryVariables, useGetProductLazyQuery} from '../../lib/generated/adminService';

  export function useLoadEntityById(id?: string) {
    const [query, state] = useGetProductLazyQuery({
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