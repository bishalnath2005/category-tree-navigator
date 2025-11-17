import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Product {
  id: string;
  name: string;
  price: string;
  rating: number;
  image: string;
  badge?: string;
}

interface ProductGridProps {
  products: Product[];
  title: string;
}

const ProductGrid = ({ products, title }: ProductGridProps) => {
  return (
    <div className="mt-6 animate-fade-in">
      <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        {title} Products
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <Card
            key={product.id}
            className="overflow-hidden hover-lift bg-card/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all group"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="relative overflow-hidden bg-muted/30">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {product.badge && (
                <Badge className="absolute top-3 right-3 gradient-primary border-0">
                  {product.badge}
                </Badge>
              )}
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                {product.name}
              </h4>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-medium">{product.rating}</span>
                </div>
                <span className="text-muted-foreground text-sm">(4.5k reviews)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">{product.price}</span>
                <Button size="sm" className="gradient-primary border-0 group-hover:scale-105 transition-transform">
                  <ShoppingCart className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
