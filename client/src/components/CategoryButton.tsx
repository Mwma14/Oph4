import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface CategoryButtonProps {
  name: string;
  icon: LucideIcon;
  isActive?: boolean;
  productCount?: number;
  onClick: () => void;
}

export default function CategoryButton({ 
  name, 
  icon: Icon, 
  isActive = false, 
  productCount,
  onClick 
}: CategoryButtonProps) {
  return (
    <Button
      variant={isActive ? "default" : "outline"}
      className={`justify-between h-auto p-4 w-full ${
        isActive 
          ? 'bg-primary text-primary-foreground border-primary' 
          : 'border-muted-foreground/20 text-foreground hover:bg-accent hover:text-accent-foreground'
      }`}
      onClick={onClick}
      data-testid={`category-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center space-x-3">
        <Icon className="w-5 h-5" />
        <span className="font-medium">{name}</span>
      </div>
      {productCount !== undefined && (
        <Badge 
          variant={isActive ? "secondary" : "outline"} 
          className="ml-2 text-xs"
        >
          {productCount}
        </Badge>
      )}
    </Button>
  );
}