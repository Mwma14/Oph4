import { useState } from 'react';
import { Button } from "@/components/ui/button";
import PurchaseModal from '../PurchaseModal';

export default function PurchaseModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="p-4 bg-background min-h-screen">
      <div className="max-w-md">
        <Button onClick={() => setIsOpen(true)}>
          Open Purchase Modal
        </Button>
        
        <PurchaseModal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          productName="500 Points"
          priceCredits={15.00}
          priceMMK={1500}
          userBalance={99999.99}
          operator="ATOM"
          onConfirm={(phoneNumber) => {
            console.log(`Purchase confirmed for phone: ${phoneNumber}`);
            setIsOpen(false);
          }}
        />
      </div>
    </div>
  );
}