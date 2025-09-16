import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface DashboardCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
  className?: string;
}

export default function DashboardCard({ 
  title, 
  description, 
  icon: Icon, 
  onClick,
  className = ""
}: DashboardCardProps) {
  return (
    <Card 
      className={`cursor-pointer p-6 hover-elevate transition-all duration-200 ${className}`}
      onClick={onClick}
      data-testid={`dashboard-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-start space-x-4">
        <div className="p-3 rounded-lg bg-primary/10">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-foreground truncate">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </Card>
  );
}