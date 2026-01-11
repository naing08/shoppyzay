import { gql } from '@apollo/client';

export const LOGIN_USER = gql`
  mutation LoginUser($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        name
        email
        avatar
      }
    }
  }
`;

export const REGISTER_USER = gql`
  mutation RegisterUser($name: String!, $email: String!, $password: String!) {
    register(name: $name, email: $email, password: $password) {
      token
      user {
        id
        name
        email
        avatar
      }
    }
  }
`;

export const ADD_TO_CART = gql`
  mutation AddToCart($productId: ID!, $quantity: Int!) {
    addToCart(productId: $productId, quantity: $quantity) {
      id
      items {
        id
        product {
          id
          name
          price
          images
          stock
        }
        quantity
        price
      }
      total
      itemCount
    }
  }
`;

export const UPDATE_CART_ITEM = gql`
  mutation UpdateCartItem($itemId: ID!, $quantity: Int!) {
    updateCartItem(itemId: $itemId, quantity: $quantity) {
      id
      items {
        id
        product {
          id
          name
          price
          images
          stock
        }
        quantity
        price
      }
      total
      itemCount
    }
  }
`;

export const REMOVE_FROM_CART = gql`
  mutation RemoveFromCart($itemId: ID!) {
    removeFromCart(itemId: $itemId) {
      id
      items {
        id
        product {
          id
          name
          price
          images
          stock
        }
        quantity
        price
      }
      total
      itemCount
    }
  }
`;

export const CREATE_ORDER = gql`
  mutation CreateOrder($input: OrderInput!) {
    createOrder(input: $input) {
      id
      total
      status
      createdAt
      items {
        id
        product {
          id
          name
          images
        }
        quantity
        price
      }
    }
  }
`;

export const UPDATE_PROFILE = gql`
  mutation UpdateProfile($input: UserUpdateInput!) {
    updateProfile(input: $input) {
      id
      name
      email
      avatar
      phone
    }
  }
`;

export const ADD_PRODUCT_REVIEW = gql`
  mutation AddProductReview($productId: ID!, $rating: Int!, $comment: String!) {
    addProductReview(productId: $productId, rating: $rating, comment: $comment) {
      id
      user {
        id
        name
        avatar
      }
      rating
      comment
      createdAt
    }
  }
`;