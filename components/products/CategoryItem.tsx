import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CategoryItemType } from '../layout/Navigation';

interface CategoryItemProps {
  category: CategoryItemType;
  selectedCategory?: string;
  onSelect: (id: string, checked: boolean) => void;
}

export const CategoryItem: React.FC<CategoryItemProps> = ({
  category,
  selectedCategory,
  onSelect,
}) => {
  const hasSubcategories = category.subCategories?.length > 0;

  // ✅ If category has subcategories → Tree view (NO checkbox)
  if (hasSubcategories) {
    return (
      <div className="ml-2">
        <div className="font-medium text-sm mb-1">
          {category.name}
        </div>

        <div className="ml-4 space-y-2 border-l pl-3">
          {category.subCategories!.map((sub) => (
            <CategoryItem
              key={sub._id}
              category={sub}
              selectedCategory={selectedCategory}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    );
  }

  // ✅ No subcategories → Show checkbox
  return (
    <div className="flex items-center space-x-2">
      <Checkbox
        id={category._id}
        checked={selectedCategory === category._id}
        onCheckedChange={(checked) =>
          onSelect(category._id, checked as boolean)
        }
      />
      <Label htmlFor={category._id} className="text-sm cursor-pointer">
        {category.name}
      </Label>
    </div>
  );
};
