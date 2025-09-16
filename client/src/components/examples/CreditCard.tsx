import { useState } from 'react';
import CreditCard from '../CreditCard';

export default function CreditCardExample() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  
  const creditPackages = [
    { amount: 10, mmkValue: 1000 },
    { amount: 30, mmkValue: 3000 },
    { amount: 50, mmkValue: 5000 },
    { amount: 100, mmkValue: 10000 }
  ];

  return (
    <div className="p-4 bg-background min-h-screen">
      <div className="max-w-4xl">
        <h2 className="text-xl font-bold text-foreground mb-4">Step 1: Choose Amount</h2>
        <p className="text-sm text-muted-foreground mb-6">Quick Buy</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {creditPackages.map((pkg) => (
            <CreditCard
              key={pkg.amount}
              amount={pkg.amount}
              mmkValue={pkg.mmkValue}
              isSelected={selectedAmount === pkg.amount}
              onSelect={() => {
                setSelectedAmount(pkg.amount);
                console.log(`Selected ${pkg.amount} credits for ${pkg.mmkValue} MMK`);
              }}
            />
          ))}
        </div>
        
        {selectedAmount && (
          <div className="mt-6 p-4 bg-card rounded-lg border">
            <p className="text-sm text-foreground">
              Selected: <span className="font-bold text-primary">{selectedAmount} C</span> for{' '}
              <span className="font-bold">{(selectedAmount * 100).toLocaleString()} MMK</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}