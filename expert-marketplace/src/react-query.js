import { QueryClient } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60,
      cacheTime: 1000 * 60 * 5,
      onError: (error) => {
        // Handle error globally
        // e.g., show toast or log
      },
    },
    mutations: {
      onMutate: async (variables) => {
        // Optimistic update logic
      },
      onError: (error, variables, context) => {
        // Rollback logic
      },
      onSettled: () => {
        // Refetch or cleanup
      },
    },
  },
});

export default queryClient;
