'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@apollo/client';
import { GET_CATEGORIES, GET_BRANDS } from '@/lib/graphql/queries';
import { Brand } from '@/lib/types';
import type { ProductFilters } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { useGetAllBrandsQuery, useGetAllCategoriesQuery, Category } from '@/lib/generated/adminService';
import { CategoryItemType } from '../layout/Navigation';
import { CategoryItem } from './CategoryItem';

interface ProductFiltersProps {
  filters: ProductFilters;
  onFiltersChange: (filters: ProductFilters) => void;
}

type GqlCategory = {
  __typename?: "Category";
  _id: string;
  code: string;
  name: string;
  description: string;
  image_url?: string | null;
  subCategories?: GqlCategory[] | null;
};

export const mapCategoryToItem = (
  category: GqlCategory
): CategoryItemType => {
  return {
    _id: category._id,
    code: category.code,
    name: category.name,
    description: category.description,
    image_url: category.image_url ?? null,
    subCategories: (category.subCategories ?? []).map(mapCategoryToItem),
  };
};

export type BrandItemType = {
  _id: string;
  code: string;
  name: string;
  description: string;
  image_url?: string | null | undefined;
  status: boolean;
};

export default function ProductFilters({ filters, onFiltersChange }: ProductFiltersProps) {
  // const [categories, setCategories] = useState<Category[]>([]);
    const [categories, setCategories] = useState<CategoryItemType[]>([]);
  const [brands, setBrands] = useState<BrandItemType[]>([]);
  const [priceRange, setPriceRange] = useState([0, 1000]);

  const idFilter = (id?: string) =>
    id
      ? { eq: id }
      : { is: null };

    const { data: categoryData, loading } = useGetAllCategoriesQuery({
      variables:{
        paging:{
          limit:20,
          offset:0
        },
        filter: {
          mainCategoryId: idFilter(filters?.category)
        }
      },
      fetchPolicy:'cache-and-network',
      onCompleted: (data) => {
        setCategories(data?.getAllCategories?.nodes?.map(mapCategoryToItem));
      },
    });
    const { data: brandData, loading: brandLoading } = useGetAllBrandsQuery({
      variables:{
        paging:{
          limit:20,
          offset:0
        }
      },
      fetchPolicy:'cache-and-network',
      onCompleted: (data) => {
        setBrands(data?.getAllBrands?.nodes);
      },
    });

  // const { data: categoriesData } = useQuery(GET_CATEGORIES, {
  //   onCompleted: (data) => setCategories(data.categories),
  // });

  // const { data: brandsData } = useQuery(GET_BRANDS, {
  //   onCompleted: (data) => setBrands(data.brands),
  // });

  useEffect(() => {
    if (filters.minPrice !== undefined && filters.maxPrice !== undefined) {
      setPriceRange([filters.minPrice, filters.maxPrice]);
    }
  }, [filters.minPrice, filters.maxPrice]);

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    const newFilters = { ...filters };
    if (checked) {
      newFilters.category = categoryId;
    } else {
      delete newFilters.category;
    }
    onFiltersChange(newFilters);
  };

  const handleBrandChange = (brandId: string, checked: boolean) => {
    const newFilters = { ...filters };
    if (checked) {
      newFilters.brand = brandId;
    } else {
      delete newFilters.brand;
    }
    onFiltersChange(newFilters);
  };

  const handlePriceChange = (values: number[]) => {
    setPriceRange(values);
    onFiltersChange({
      ...filters,
      minPrice: values[0],
      maxPrice: values[1],
    });
  };

  const clearFilters = () => {
    onFiltersChange({});
    setPriceRange([0, 1000]);
  };

  const activeFiltersCount = Object.keys(filters).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        {activeFiltersCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear ({activeFiltersCount})
          </Button>
        )}
      </div>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {categories.map((category) => (
             <CategoryItem
                key={category._id}
                category={category}
                selectedCategory={filters.category}
                onSelect={handleCategoryChange}
              />
            // <div key={category._id} className="flex items-center space-x-2">
            //   <Checkbox
            //     id={category._id}
            //     checked={filters.category === category._id}
            //     onCheckedChange={(checked) =>
            //       handleCategoryChange(category._id, checked as boolean)
            //     }
            //   />
            //   <Label htmlFor={category._id} className="text-sm">
            //     {category.name}
            //     {/* <Badge variant="secondary" className="ml-2">
            //       {category.productCount}
            //     </Badge> */}
            //   </Label>
            // </div>
          ))}
        </CardContent>
      </Card>

      {/* Brands */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Brands</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {brands.map((brand) => (
            <div key={brand._id} className="flex items-center space-x-2">
              <Checkbox
                id={brand._id}
                checked={filters.brand === brand._id}
                onCheckedChange={(checked) =>
                  handleBrandChange(brand._id, checked as boolean)
                }
              />
              <Label htmlFor={brand._id} className="text-sm">
                {brand.name}
                {/* <Badge variant="secondary" className="ml-2">
                  {brand.productCount}
                </Badge> */}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Price Range */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Price Range</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider
            value={priceRange}
            onValueChange={handlePriceChange}
            max={1000}
            min={0}
            step={10}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}