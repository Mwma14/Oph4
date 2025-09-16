import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coins } from "lucide-react";

interface CreditCardProps {
  amount: number;
  mmkValue: number;
  isSelected?: boolean;
  onSelect: () => void;
}

export default function CreditCard({ amount, mmkValue, isSelected = false, onSelect }: CreditCardProps) {
  return (
    <Card 
      className={`cursor-pointer p-4 transition-all duration-200 hover-elevate ${
        isSelected ? 'ring-2 ring-primary bg-primary/5' : ''
      }`}
      onClick={onSelect}
      data-testid={`credit-card-${amount}`}
    >
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center">
          <Coins className="w-5 h-5 text-primary mr-2" />
          <span className="text-xl font-bold text-foreground">{amount} C</span>
        </div>
        <p className="text-sm text-muted-foreground">
          {mmkValue.toLocaleString()} MMK
        </p>
        {isSelected && (
          <div className="pt-2">
            <div className="w-2 h-2 bg-primary rounded-full mx-auto"></div>
          </div>
        )}
      </div>
    </Card>
  );
}