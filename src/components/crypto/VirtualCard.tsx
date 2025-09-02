import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, CreditCard } from "lucide-react";
import { useState } from "react";

export const VirtualCard = () => {
  const [showCardNumber, setShowCardNumber] = useState(false);

  return (
    <Card className="relative overflow-hidden bg-gradient-card border-0 shadow-glow-card">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-primary opacity-90" />
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-accent opacity-20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-success opacity-15 rounded-full blur-2xl" />
      
      {/* Card Content */}
      <div className="relative p-6 text-white">
        {/* Card Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-sm opacity-80 mb-1">Virtual Card</p>
            <p className="text-2xl font-bold">CryptoWallet</p>
          </div>
          <div className="flex items-center gap-2">
            <CreditCard className="w-8 h-8 opacity-80" />
          </div>
        </div>

        {/* Card Number */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm opacity-80">Card Number</p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCardNumber(!showCardNumber)}
              className="h-auto p-1 text-white hover:bg-white/10"
            >
              {showCardNumber ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </Button>
          </div>
          <p className="text-xl font-mono tracking-wider">
            {showCardNumber ? "4532 1234 5678 9012" : "•••• •••• •••• 9012"}
          </p>
        </div>

        {/* Card Details */}
        <div className="flex justify-between items-end">
          <div>
            <p className="text-xs opacity-80 mb-1">Expires</p>
            <p className="text-lg font-mono">12/27</p>
          </div>
          <div>
            <p className="text-xs opacity-80 mb-1">CVV</p>
            <p className="text-lg font-mono">{showCardNumber ? "123" : "•••"}</p>
          </div>
          <div className="text-right">
            <p className="text-xs opacity-80 mb-1">Balance</p>
            <p className="text-lg font-bold">$2,847.50</p>
          </div>
        </div>
      </div>
    </Card>
  );
};