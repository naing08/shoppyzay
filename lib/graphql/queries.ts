import { gql } from '@apollo/client';

export const GET_PRODUCTS = gql`
  query GetProducts(
    $first: Int
    $after: String
    $category: String
    $brand: String
    $minPrice: Float
    $maxPrice: Float
    $search: String
    $sortBy: String
  ) {
    products(
      first: $first
      after: $after
      category: $category
      brand: $brand
      minPrice: $minPrice
      maxPrice: $maxPrice
      search: $search
      sortBy: $sortBy
    ) {
      edges {
        node {
          id
          name
          description
          price
          images
          category
          brand
          rating
          reviewCount
          stock
          discount
          featured
          createdAt
        }
        cursor
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;

export const GET_PRODUCT_BY_ID = gql`
  query GetProductById($id: ID!) {
    product(id: $id) {
      id
      name
      description
      price
      images
      category
      brand
      rating
      reviewCount
      stock
      discount
      featured
      specifications
      reviews {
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
      relatedProducts {
        id
        name
        price
        images
        rating
        discount
      }
    }
  }
`;

export const GET_CATEGORIES = gql`
  query GetCategories {
    categories {
      id
      name
      slug
      image
      productCount
    }
  }
`;

export const GET_BRANDS = gql`
  query GetBrands {
    brands {
      id
      name
      slug
      logo
      productCount
    }
  }
`;

export const GET_USER_PROFILE = gql`
  query GetUserProfile {
    me {
      id
      name
      email
      avatar
      phone
      addresses {
        id
        type
        street
        city
        state
        zipCode
        country
        isDefault
      }
      orders {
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
  }
`;

export const GET_CART = gql`
  query GetCart {
    cart {
      id
      items {
        id
        product {
          id
          name
          price
          images
          stock
          discount
        }
        quantity
        price
      }
      total
      itemCount
    }
  }
`;

export const GET_ORDERS = gql`
  query GetOrders($first: Int, $after: String) {
    orders(first: $first, after: $after) {
      edges {
        node {
          id
          total
          status
          createdAt
          shippingAddress {
            street
            city
            state
            zipCode
            country
          }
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
        cursor
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;