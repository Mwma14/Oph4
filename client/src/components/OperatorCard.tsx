import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

interface OperatorCardProps {
  name: string;
  logo: string;
  color: string;
  onClick: () => void;
}

export default function OperatorCard({ name, logo, color, onClick }: OperatorCardProps) {
  const colorClasses = {
    atom: "from-purple-500/20 to-purple-700/20 hover:from-purple-500/30 hover:to-purple-700/30",
    mpt: "from-orange-500/20 to-red-600/20 hover:from-orange-500/30 hover:to-red-600/30", 
    mytel: "from-blue-500/20 to-cyan-600/20 hover:from-blue-500/30 hover:to-cyan-600/30",
    ooredoo: "from-red-500/20 to-pink-600/20 hover:from-red-500/30 hover:to-pink-600/30"
  }[color] || "from-gray-500/20 to-gray-700/20";

  return (
    <Card 
      className={`cursor-pointer p-6 border-0 bg-gradient-to-br ${colorClasses} transition-all duration-300 hover-elevate`}
      onClick={onClick}
      data-testid={`operator-card-${name.toLowerCase()}`}
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-card p-3 shadow-lg">
          <img 
            src={logo} 
            alt={`${name} logo`} 
            className="w-full h-full object-contain"
          />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground">{name}</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Browse products and packages
          </p>
        </div>
        <div className="flex items-center justify-center space-x-1 text-xs text-muted-foreground">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span>Operator</span>
        </div>
      </div>
    </Card>
  );
}