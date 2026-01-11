import { MutationResult } from '@apollo/client';
import { useEffect } from 'react';
import { useCreateUserMutation, 
    User, UserFilter, CreateUserInput, CreateUserMutation} from '../../lib/generated/adminService';

  export function useCreateEntityById(
  ): [(data: CreateUserInput) => void, MutationResult<CreateUserMutation>] {
    const [createUserFn, createState] = useCreateUserMutation({});
    return [
      async (data: CreateUserInput) => {
        await createUserFn({
            variables: {
              input: data
            },
          });
      },
      createState
    ];
  }
