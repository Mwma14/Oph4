import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PaymentMethodCardProps {
  name: string;
  isSelected?: boolean;
  onSelect: () => void;
}

export default function PaymentMethodCard({ name, isSelected = false, onSelect }: PaymentMethodCardProps) {
  const getPaymentColor = (paymentName: string) => {
    switch (paymentName.toLowerCase()) {
      case 'kpay':
        return 'from-blue-500/20 to-indigo-600/20';
      case 'wave pay':
        return 'from-purple-500/20 to-pink-600/20';
      default:
        return 'from-gray-500/20 to-gray-700/20';
    }
  };

  return (
    <Card 
      className={`cursor-pointer p-6 transition-all duration-200 hover-elevate bg-gradient-to-br ${getPaymentColor(name)} ${
        isSelected ? 'ring-2 ring-primary' : ''
      }`}
      onClick={onSelect}
      data-testid={`payment-method-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-foreground">{name}</h3>
        {isSelected && (
          <Badge variant="secondary" className="bg-primary/20 text-primary">
            Selected
          </Badge>
        )}
      </div>
    </Card>
  );
}