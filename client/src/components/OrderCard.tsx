import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Phone, Package } from "lucide-react";

interface OrderCardProps {
  orderId: string;
  productName: string;
  priceCredits: number;
  phoneNumber: string;
  status: 'pending' | 'approved' | 'declined';
  date: string;
  operator: string;
}

export default function OrderCard({ 
  orderId, 
  productName, 
  priceCredits, 
  phoneNumber,
  status,
  date,
  operator 
}: OrderCardProps) {
  const statusConfig = {
    pending: {
      color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      label: "Pending Approval"
    },
    approved: {
      color: "bg-green-500/10 text-green-400 border-green-500/20", 
      label: "Approved"
    },
    declined: {
      color: "bg-red-500/10 text-red-400 border-red-500/20",
      label: "Declined"
    }
  };

  const operatorColors = {
    atom: "text-purple-400",
    mpt: "text-orange-400",
    mytel: "text-blue-400",
    ooredoo: "text-red-400"
  }[operator.toLowerCase()] || "text-gray-400";

  return (
    <Card className="p-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground">{productName}</h3>
          <Badge className={statusConfig[status].color}>
            {statusConfig[status].label}
          </Badge>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Order ID:</span>
            <span className="text-foreground font-mono">{orderId}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Cost:</span>
            <span className="text-primary font-bold">{priceCredits.toFixed(2)} C</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center text-muted-foreground">
              <Phone className="w-3 h-3 mr-1" />
              <span>Deliver to:</span>
            </div>
            <span className="text-foreground font-mono">{phoneNumber}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center text-muted-foreground">
              <Calendar className="w-3 h-3 mr-1" />
              <span>Date:</span>
            </div>
            <span className="text-foreground">{date}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center text-muted-foreground">
              <Package className="w-3 h-3 mr-1" />
              <span>Operator:</span>
            </div>
            <span className={`font-medium ${operatorColors}`}>{operator.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}