import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  name: string;
  priceMMK: number;
  priceCredits: number;
  category: string;
  operator: string;
  description?: string;
  onBuy: () => void;
}

export default function ProductCard({ 
  name, 
  priceMMK, 
  priceCredits, 
  category,
  operator,
  description,
  onBuy 
}: ProductCardProps) {
  const operatorColors = {
    atom: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    mpt: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    mytel: "bg-blue-500/10 text-blue-400 border-blue-500/20", 
    ooredoo: "bg-red-500/10 text-red-400 border-red-500/20"
  }[operator.toLowerCase()] || "bg-gray-500/10 text-gray-400 border-gray-500/20";

  return (
    <Card className="p-4 hover-elevate transition-all duration-200">
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-foreground text-lg">{name}</h3>
            {description && (
              <p className="text-sm text-muted-foreground mt-1">{description}</p>
            )}
          </div>
          <Badge className={`text-xs ${operatorColors}`}>
            {operator}
          </Badge>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Price:</span>
            <span className="text-sm text-foreground">{priceMMK.toLocaleString()} MMK</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Credits:</span>
            <span className="text-lg font-bold text-primary">{priceCredits.toFixed(2)} C</span>
          </div>
        </div>

        <Button 
          onClick={onBuy}
          className="w-full"
          size="sm"
          data-testid={`button-buy-${name.toLowerCase().replace(/\s+/g, '-')}`}
        >
          Buy
        </Button>
      </div>
    </Card>
  );
}