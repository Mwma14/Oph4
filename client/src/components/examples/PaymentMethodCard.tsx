import { useState } from 'react';
import PaymentMethodCard from '../PaymentMethodCard';

export default function PaymentMethodCardExample() {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  
  const paymentMethods = ['KPay', 'Wave Pay'];

  return (
    <div className="p-4 bg-background min-h-screen">
      <div className="max-w-2xl">
        <h2 className="text-xl font-bold text-foreground mb-2">Step 2: Select Payment Method</h2>
        <p className="text-sm text-muted-foreground mb-6">
          You are purchasing for 3,000 MMK.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paymentMethods.map((method) => (
            <PaymentMethodCard
              key={method}
              name={method}
              isSelected={selectedMethod === method}
              onSelect={() => {
                setSelectedMethod(method);
                console.log(`Selected payment method: ${method}`);
              }}
            />
          ))}
        </div>
        
        {selectedMethod && (
          <div className="mt-6 p-4 bg-card rounded-lg border">
            <p className="text-sm text-foreground">
              Payment method: <span className="font-bold text-primary">{selectedMethod}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}