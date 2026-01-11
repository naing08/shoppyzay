import { MutationResult } from '@apollo/client';
import { useEffect } from 'react';
import { useLoginMutation, 
    User, UserFilter, LoginInputDto, LoginMutation} from '../../lib/generated/adminService';

  export function useLogin(
  ): [(data: LoginInputDto) => void, MutationResult<LoginMutation>] {
    const [LoginFn, createState] = useLoginMutation({});
    return [
      async (data: LoginInputDto) => {
        await LoginFn({
            variables: {
              data: data
            },
          });
      },
      createState
    ];
  }
