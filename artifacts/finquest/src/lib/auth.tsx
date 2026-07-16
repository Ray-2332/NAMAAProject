import { type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useGetCurrentUser, useLogout as useLogoutMutation, getGetCurrentUserQueryKey } from '@workspace/api-client-react';
import { AuthContext } from './auth-context';

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useGetCurrentUser({
    query: {
      queryKey: getGetCurrentUserQueryKey(),
      retry: false,
      // A 401 here just means "not logged in" — not an error to retry or surface.
      throwOnError: false,
    },
  });

  const logoutMutation = useLogoutMutation();

  const logout = async () => {
    await logoutMutation.mutateAsync();
    queryClient.clear();
  };

  return (
    <AuthContext.Provider
      value={{
        user: user ?? null,
        isLoading,
        isAuthenticated: Boolean(user),
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
