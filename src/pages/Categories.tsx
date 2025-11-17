import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronDown, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Category {
  id: string;
  name: string;
  children?: Category[];
  isExpanded?: boolean;
}

const mockCategories: Category = {
  id: "root",
  name: "Products",
  children: [
    {
      id: "electronics",
      name: "Electronics",
      children: [
        {
          id: "mobiles",
          name: "Mobiles",
          children: [
            { id: "apple", name: "Apple" },
            { id: "samsung", name: "Samsung" },
            { id: "oneplus", name: "OnePlus" },
            { id: "xiaomi", name: "Xiaomi" },
          ],
        },
        {
          id: "laptops",
          name: "Laptops",
          children: [
            { id: "dell", name: "Dell" },
            { id: "hp", name: "HP" },
            { id: "lenovo", name: "Lenovo" },
            { id: "apple-laptops", name: "Apple" },
          ],
        },
      ],
    },
    {
      id: "fashion",
      name: "Fashion",
      children: [
        {
          id: "men",
          name: "Men",
          children: [
            { id: "shirts", name: "Shirts" },
            { id: "pants", name: "Pants" },
            { id: "shoes", name: "Shoes" },
          ],
        },
        {
          id: "ladies",
          name: "Ladies",
          children: [
            { id: "dresses", name: "Dresses" },
            { id: "tops", name: "Tops" },
            { id: "accessories", name: "Accessories" },
          ],
        },
      ],
    },
  ],
};

const CategoryNode = ({ 
  category, 
  level = 0,
  onToggle 
}: { 
  category: Category; 
  level?: number;
  onToggle: (id: string) => void;
}) => {
  const hasChildren = category.children && category.children.length > 0;
  
  return (
    <div className="animate-fade-in">
      <div
        className={`flex items-center gap-2 p-3 rounded-lg hover:bg-accent/50 cursor-pointer transition-all hover-lift group ${
          level > 0 ? 'ml-6' : ''
        }`}
        onClick={() => hasChildren && onToggle(category.id)}
      >
        {hasChildren && (
          <div className="text-primary transition-transform group-hover:scale-110">
            {category.isExpanded ? (
              <ChevronDown className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </div>
        )}
        <span className="font-medium text-foreground group-hover:text-primary transition-colors">
          {category.name}
        </span>
      </div>
      
      {category.isExpanded && category.children && (
        <div className="mt-1">
          {category.children.map((child) => (
            <CategoryNode
              key={child.id}
              category={child}
              level={level + 1}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Categories = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category>(mockCategories);

  const toggleCategory = (id: string) => {
    const updateExpanded = (cat: Category): Category => {
      if (cat.id === id) {
        return { ...cat, isExpanded: !cat.isExpanded };
      }
      if (cat.children) {
        return {
          ...cat,
          children: cat.children.map(updateExpanded),
        };
      }
      return cat;
    };

    setCategories(updateExpanded(categories));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-2">
              Product Categories
            </h1>
            <p className="text-muted-foreground">
              Click on categories to expand and explore the tree structure
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="hover-lift"
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
        </div>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <CategoryNode category={categories} onToggle={toggleCategory} />
        </Card>
      </div>
    </div>
  );
};

export default Categories;
