import { useState } from 'react';
import CategoryButton from '../CategoryButton';
import { Database, Clock, Star, Package, Phone } from 'lucide-react';

export default function CategoryButtonExample() {
  const [activeCategory, setActiveCategory] = useState<string>('Data');
  
  const categories = [
    { name: 'Data', icon: Database, productCount: 5 },
    { name: 'Minutes', icon: Clock, productCount: 8 },
    { name: 'Points', icon: Star, productCount: 3 },
    { name: 'Packages', icon: Package, productCount: 4 },
    { name: 'Beautiful Numbers', icon: Phone, productCount: 12 }
  ];

  return (
    <div className="p-4 bg-background min-h-screen">
      <div className="max-w-md">
        <h2 className="text-xl font-bold text-foreground mb-4">Operator: ATOM</h2>
        <div className="space-y-2">
          {categories.map((category) => (
            <CategoryButton
              key={category.name}
              name={category.name}
              icon={category.icon}
              isActive={activeCategory === category.name}
              productCount={category.productCount}
              onClick={() => {
                setActiveCategory(category.name);
                console.log(`Selected category: ${category.name}`);
              }}
            />
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-card rounded-lg border">
          <p className="text-sm text-foreground">
            Active category: <span className="font-bold text-primary">{activeCategory}</span>
          </p>
        </div>
      </div>
    </div>
  );
}