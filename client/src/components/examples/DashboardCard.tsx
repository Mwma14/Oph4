import DashboardCard from '../DashboardCard';
import { ShoppingBag, CreditCard, Package, HelpCircle } from 'lucide-react';

export default function DashboardCardExample() {
  return (
    <div className="p-4 bg-background min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
        <DashboardCard
          title="Browse Products"
          description="View our catalog of digital goods."
          icon={ShoppingBag}
          onClick={() => console.log('Browse Products clicked')}
        />
        <DashboardCard
          title="Buy Credits"
          description="Top up your account balance."
          icon={CreditCard}
          onClick={() => console.log('Buy Credits clicked')}
        />
        <DashboardCard
          title="My Orders"
          description="Check your order history and status."
          icon={Package}
          onClick={() => console.log('My Orders clicked')}
        />
        <DashboardCard
          title="FAQ"
          description="Find answers to common questions."
          icon={HelpCircle}
          onClick={() => console.log('FAQ clicked')}
        />
      </div>
    </div>
  );
}