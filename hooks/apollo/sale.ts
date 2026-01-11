import { MutationResult } from '@apollo/client';
import { useEffect } from 'react';
// import { useCreateSaleMutation, 
//     Sale, SaleFilter, CreateSaleInput, CreateSaleMutation,
//     useGetSaleLazyQuery} from '../../lib/generated/adminService';

// export function useLoadEntityById(id?: string) {
//   const [query, state] = useGetSaleLazyQuery({
//     fetchPolicy: 'no-cache',
//   });
//   useEffect(() => {
//     if (id) {
//       query({
//         variables: {
//           id,
//         },
//       });
//     }
//   }, [id,query]);
//   return state;
// }

//   export function useCreateEntityById(
//   ): [(data: CreateSaleInput) => void, MutationResult<CreateSaleMutation>] {
//     const [createSaleFn, createState] = useCreateSaleMutation({});
//     return [
//       async (data: CreateSaleInput) => {
//         await createSaleFn({
//             variables: {
//               input: data
//             },
//           });
//       },
//       createState
//     ];
//   }
