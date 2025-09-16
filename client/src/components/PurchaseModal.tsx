import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

interface PurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  priceCredits: number;
  priceMMK: number;
  userBalance: number;
  operator: string;
  onConfirm: (phoneNumber: string) => void;
}

export default function PurchaseModal({
  isOpen,
  onClose,
  productName,
  priceCredits,
  priceMMK,
  userBalance,
  operator,
  onConfirm
}: PurchaseModalProps) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isValid, setIsValid] = useState(false);

  const validatePhoneNumber = (phone: string) => {
    // Myanmar phone number validation
    const phoneRegex = /^09\d{7,9}$/;
    const valid = phoneRegex.test(phone);
    setIsValid(valid);
    return valid;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhoneNumber(value);
    validatePhoneNumber(value);
  };

  const handleConfirm = () => {
    if (isValid && userBalance >= priceCredits) {
      onConfirm(phoneNumber);
      setPhoneNumber("");
      setIsValid(false);
    }
  };

  const balanceAfter = userBalance - priceCredits;
  const hasEnoughBalance = userBalance >= priceCredits;

  const operatorColors = {
    atom: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    mpt: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    mytel: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    ooredoo: "bg-red-500/10 text-red-400 border-red-500/20"
  }[operator.toLowerCase()] || "bg-gray-500/10 text-gray-400 border-gray-500/20";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Confirm Your Purchase</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {!hasEnoughBalance && (
            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-sm text-destructive text-center">
                Insufficient balance. Please deposit credits first.
              </p>
            </div>
          )}

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Product:</span>
              <div className="flex items-center space-x-2">
                <span className="font-medium">{productName}</span>
                <Badge className={`text-xs ${operatorColors}`}>
                  {operator.toUpperCase()}
                </Badge>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Cost:</span>
              <span className="text-primary font-bold">{priceCredits.toFixed(2)} C</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Your Balance:</span>
              <span className="font-medium">{userBalance.toFixed(2)} C</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Balance After:</span>
              <span className={`font-bold ${balanceAfter >= 0 ? 'text-primary' : 'text-destructive'}`}>
                {balanceAfter.toFixed(2)} C
              </span>
            </div>
          </div>

          {hasEnoughBalance && (
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium">
                Delivery Information
              </Label>
              <p className="text-xs text-muted-foreground">
                Please enter the phone number to deliver {productName} to:
              </p>
              <Input
                id="phone"
                placeholder="e.g., 09123456789"
                value={phoneNumber}
                onChange={handlePhoneChange}
                className={`${isValid ? 'border-green-500' : phoneNumber ? 'border-destructive' : ''}`}
                data-testid="input-phone-number"
              />
              {phoneNumber && !isValid && (
                <p className="text-xs text-destructive">
                  Please enter a valid Myanmar phone number (09xxxxxxxx)
                </p>
              )}
            </div>
          )}

          <div className="flex space-x-2 pt-4">
            <Button 
              variant="outline" 
              onClick={onClose} 
              className="flex-1"
              data-testid="button-cancel-purchase"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleConfirm}
              disabled={!hasEnoughBalance || !isValid}
              className="flex-1"
              data-testid="button-confirm-purchase"
            >
              Confirm Purchase
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}