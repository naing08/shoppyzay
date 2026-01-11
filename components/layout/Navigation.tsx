'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useQuery } from '@apollo/client';
import { GET_CATEGORIES } from '@/lib/graphql/queries';
import { Category } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { ChevronDown, Star, Tag, Truck } from 'lucide-react';
import { useGetAllCategoriesQuery } from '@/lib/generated/adminService';

export type CategoryItemType = {
  _id: string;
  code: string;
  name: string;
  description: string;
  image_url?: string | null | undefined;
  subCategories: Array<CategoryItemType>;
};

export default function Navigation() {
  const [categories, setCategories] = useState<CategoryItemType[]>([]);
  //const [categories, setCategories] = useState<Category[]>([]);

  const { data, loading } = useGetAllCategoriesQuery({
    variables:{
      paging:{
        limit:20,
        offset:0
      },
      filter:{
        mainCategoryId:{
          is: null
        }
      }
    },
    fetchPolicy:'cache-and-network',
    onCompleted: (data) => {
      //setCategories(data.getAllCategories?.nodes);
    },
  });
  
  // const { data, loading } = useQuery(GET_CATEGORIES, {
  //   onCompleted: (data) => {
  //     setCategories(data.categories);
  //   },
  // });

  return (
    <nav className="bg-gray-50 border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-12">
          <NavigationMenu>
            <NavigationMenuList className="flex space-x-6">
              <NavigationMenuItem>
                <NavigationMenuTrigger>
                  Categories
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid grid-cols-3 gap-4 p-6 w-96">
                    {data?.getAllCategories?.nodes.slice(0, 9).map((category) => (
                      <Link
                        key={category._id}
                        href={`/products?category=${category._id}`}
                        className="block p-2 rounded-md hover:bg-gray-100"
                      >
                        <div className="font-medium text-sm">{category.name}</div>
                        <div className="text-xs text-gray-500">
                          {/* {category.productCount} products */}
                        </div>
                      </Link>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/deals" className="flex items-center space-x-1 text-sm font-medium">
                  <Tag className="h-4 w-4" />
                  <span>Deals</span>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/new-arrivals" className="flex items-center space-x-1 text-sm font-medium">
                  <Star className="h-4 w-4" />
                  <span>New Arrivals</span>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/brands" className="text-sm font-medium">
                  Brands
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Truck className="h-4 w-4" />
              <span>Free Shipping on orders over $50</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}