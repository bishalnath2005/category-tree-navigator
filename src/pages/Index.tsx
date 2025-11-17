import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TreePine, Sparkles, Zap, Package } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center p-8">
        <div className="max-w-4xl w-full">
          {/* Hero Section */}
          <div className="text-center mb-12 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 hover-lift">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Dynamic Product Categories</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-fade-in">
              A Tree Structure Approach
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Navigate through hierarchical product categories with an intuitive tree-based interface
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 hover-lift bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all">
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4 gradient-glow">
                <TreePine className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Tree Navigation</h3>
              <p className="text-sm text-muted-foreground">
                Explore categories like Electronics, Fashion, and more in a hierarchical structure
              </p>
            </Card>

            <Card className="p-6 hover-lift bg-card/50 backdrop-blur-sm border-secondary/20 hover:border-secondary/40 transition-all">
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 shadow-lg shadow-secondary/20">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Dynamic Loading</h3>
              <p className="text-sm text-muted-foreground">
                Categories and products load on-demand for optimal performance
              </p>
            </Card>

            <Card className="p-6 hover-lift bg-card/50 backdrop-blur-sm border-accent/20 hover:border-accent/40 transition-all">
              <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4 shadow-lg shadow-accent/20">
                <Package className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Rich Products</h3>
              <p className="text-sm text-muted-foreground">
                View detailed product information with images and specifications
              </p>
            </Card>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <Link to="/categories">
              <Button 
                size="lg" 
                className="gradient-primary text-lg px-8 py-6 rounded-xl hover:scale-105 transition-all shadow-lg hover:shadow-xl shadow-primary/20 hover:shadow-primary/40 border-0"
              >
                <span className="mr-2">Enter Product Categories</span>
                <Sparkles className="w-5 h-5" />
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground mt-4">
              Click to explore the complete category tree
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
