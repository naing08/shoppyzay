'use client';

import './globals.css';
import { Inter } from 'next/font/google';
import { ApolloProvider } from '@apollo/client';
import { ThemeProvider } from 'next-themes';
import client from '@/lib/apollo-client';
import { AuthProvider } from '@/contexts/AuthContext';
import { CartProvider } from '@/contexts/CartContext';
import { Toaster } from '@/components/ui/sonner';
import createApolloClient from '@/lib/apollo';
import { saveToken, UserTokenWithData } from '@/lib/auth';
// import { useAppDispatch } from '@/hooks/useAppDispatch';
import { removeCookie } from '@/lib';

const inter = Inter({ subsets: ['latin'] });

export const apolloClient = createApolloClient(
  (tokens: UserTokenWithData) => {
    saveToken(tokens);
  },
  () => {
    //const dispatch = useAppDispatch();
    //dispatch(clearUser());
    removeCookie('accessToken');
    removeCookie('refreshToken');
    removeCookie('expiredAccessTokenAt');
    removeCookie('expiredRefreshTokenAt');
  },
);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ApolloProvider client={client}>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
            <AuthProvider>
              <CartProvider>
                {children}
                <Toaster />
              </CartProvider>
            </AuthProvider>
          </ThemeProvider>
        </ApolloProvider>
      </body>
    </html>
  );
}