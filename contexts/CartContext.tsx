'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { GET_CART } from '@/lib/graphql/queries';
import { ADD_TO_CART, UPDATE_CART_ITEM, REMOVE_FROM_CART } from '@/lib/graphql/mutations';
import { Cart, CartItem } from '@/lib/types';

interface CartContextType {
  cart: Cart | null;
  isLoading: boolean;
  addToCart: (productId: string, quantity: number) => Promise<void>;
  updateCartItem: (itemId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<Cart | null>(null);

  const { data, loading, refetch } = useQuery(GET_CART, {
    onCompleted: (data) => {
      setCart(data.cart);
    },
  });

  const [addToCartMutation] = useMutation(ADD_TO_CART, {
    onCompleted: (data) => {
      setCart(data.addToCart);
    },
  });

  const [updateCartItemMutation] = useMutation(UPDATE_CART_ITEM, {
    onCompleted: (data) => {
      setCart(data.updateCartItem);
    },
  });

  const [removeFromCartMutation] = useMutation(REMOVE_FROM_CART, {
    onCompleted: (data) => {
      setCart(data.removeFromCart);
    },
  });

  const addToCart = async (productId: string, quantity: number) => {
    try {
      await addToCartMutation({
        variables: { productId, quantity },
      });
    } catch (error) {
      throw error;
    }
  };

  const updateCartItem = async (itemId: string, quantity: number) => {
    try {
      await updateCartItemMutation({
        variables: { itemId, quantity },
      });
    } catch (error) {
      throw error;
    }
  };

  const removeFromCart = async (itemId: string) => {
    try {
      await removeFromCartMutation({
        variables: { itemId },
      });
    } catch (error) {
      throw error;
    }
  };

  const clearCart = () => {
    setCart(null);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading: loading,
        addToCart,
        updateCartItem,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};