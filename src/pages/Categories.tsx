import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronDown, Home, Package2, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ProductGrid from "@/components/ProductGrid";
import { productData } from "@/data/products";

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
  onToggle,
  onSelectLeaf,
  selectedLeaf
}: { 
  category: Category; 
  level?: number;
  onToggle: (id: string) => void;
  onSelectLeaf: (id: string, name: string) => void;
  selectedLeaf: string | null;
}) => {
  const hasChildren = category.children && category.children.length > 0;
  const isSelected = selectedLeaf === category.id;
  
  const handleClick = () => {
    if (hasChildren) {
      onToggle(category.id);
    } else {
      onSelectLeaf(category.id, category.name);
    }
  };
  
  return (
    <div className="animate-fade-in">
      <div
        className={`flex items-center gap-3 p-4 rounded-lg cursor-pointer transition-all group relative overflow-hidden ${
          level > 0 ? 'ml-6' : ''
        } ${
          isSelected 
            ? 'bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/40 shadow-lg' 
            : 'hover:bg-accent/50 border border-transparent'
        }`}
        onClick={handleClick}
      >
        {/* Animated background effect */}
        {isSelected && (
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 animate-pulse" />
        )}
        
        <div className="relative z-10 flex items-center gap-3 w-full">
          {hasChildren ? (
            <div className={`text-primary transition-all duration-300 ${category.isExpanded ? 'rotate-90' : ''}`}>
              <ChevronRight className="w-5 h-5" />
            </div>
          ) : (
            <Package2 className={`w-5 h-5 transition-colors ${isSelected ? 'text-primary' : 'text-muted-foreground group-hover:text-primary'}`} />
          )}
          
          <span className={`font-medium transition-all ${
            isSelected 
              ? 'text-primary font-semibold text-lg' 
              : 'text-foreground group-hover:text-primary'
          }`}>
            {category.name}
          </span>
          
          {isSelected && (
            <Sparkles className="w-4 h-4 text-primary ml-auto animate-pulse" />
          )}
        </div>
      </div>
      
      {category.isExpanded && category.children && (
        <div className="mt-2 space-y-1">
          {category.children.map((child) => (
            <CategoryNode
              key={child.id}
              category={child}
              level={level + 1}
              onToggle={onToggle}
              onSelectLeaf={onSelectLeaf}
              selectedLeaf={selectedLeaf}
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
  const [selectedLeaf, setSelectedLeaf] = useState<string | null>(null);
  const [selectedLeafName, setSelectedLeafName] = useState<string>("");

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

  const handleSelectLeaf = (id: string, name: string) => {
    setSelectedLeaf(id);
    setSelectedLeafName(name);
  };

  const currentProducts = selectedLeaf ? productData[selectedLeaf] || [] : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-8">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-2">
              Product Categories
            </h1>
            <p className="text-muted-foreground text-lg">
              Click on categories to expand and explore products
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="hover-lift border-primary/30 hover:border-primary/60"
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Category Tree */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 sticky top-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Package2 className="w-5 h-5 text-primary" />
                Browse Categories
              </h2>
              <CategoryNode 
                category={categories} 
                onToggle={toggleCategory}
                onSelectLeaf={handleSelectLeaf}
                selectedLeaf={selectedLeaf}
              />
            </Card>
          </div>

          {/* Product Display */}
          <div className="lg:col-span-2">
            {currentProducts.length > 0 ? (
              <ProductGrid products={currentProducts} title={selectedLeafName} />
            ) : (
              <Card className="p-12 text-center bg-card/50 backdrop-blur-sm border-primary/20">
                <Package2 className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-2xl font-semibold mb-2">Select a Category</h3>
                <p className="text-muted-foreground">
                  Click on any product category to view available items
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
