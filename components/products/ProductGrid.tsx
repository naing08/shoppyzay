'use client';

import { useQuery } from '@apollo/client';
import { GET_PRODUCTS } from '@/lib/graphql/queries';
import { Product, ProductFilters } from '@/lib/types';
import ProductCard from './ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetAllProductsQuery } from '@/lib/generated/adminService';
import { features } from 'node:process';

interface ProductGridProps {
  filters?: ProductFilters;
  limit?: number;
}

export default function ProductGrid({ filters, limit = 20 }: ProductGridProps) {
  const { data, loading, refetch, error } = useGetAllProductsQuery({
      variables:{
        paging: {
          limit:20,
          offset: 0,
        },
        filter:{
          categoryId: filters?.category ? {
            eq: filters?.category
          }: {},
          brandId: filters?.brand ? {
            eq: filters?.brand
          }: {}
        }
      }
    });

  // const { data, loading, error } = useQuery(GET_PRODUCTS, {
  //   variables: {
  //     first: limit,
  //     ...filters,
  //   },
  // });

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="aspect-square w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-8 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500">Error loading products: {error.message}</p>
      </div>
    );
  }

  const products = data?.getAllProducts?.nodes?.map(({_id,name,description,sellingPrice,image_url,category,brand,balanceQty}) => ({id:_id,name,description,price:sellingPrice,images:[],category:category? category.name: '',brand:brand? brand.name: '',rating:0,reviewCount:0,stock:balanceQty,discount:0,featured:false,specification:[],review:[],relatedProducts:[],createdAt:''})) || [];

  if (products.length === 0) {
    return ( 
      <div className="text-center py-12">
        <p className="text-gray-500">No products found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}