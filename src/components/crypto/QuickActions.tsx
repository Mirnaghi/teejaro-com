import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Send, ArrowDownLeft, RefreshCw, CreditCard, PiggyBank, BarChart3 } from "lucide-react";

const actions = [
  { icon: Send, label: "Send", variant: "accent" as const },
  { icon: ArrowDownLeft, label: "Receive", variant: "success" as const },
  { icon: RefreshCw, label: "Exchange", variant: "primary" as const },
  { icon: CreditCard, label: "Card", variant: "secondary" as const },
  { icon: PiggyBank, label: "Save", variant: "secondary" as const },
  { icon: BarChart3, label: "Invest", variant: "primary" as const }
];

export const QuickActions = () => {
  return (
    <Card className="bg-gradient-card border-border/50">
      <CardContent className="p-4">
        <div className="grid grid-cols-3 gap-3">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant}
              className="flex flex-col items-center gap-2 h-auto py-4 px-3 transition-all duration-300 hover:scale-105"
            >
              <action.icon className="w-6 h-6" />
              <span className="text-xs font-medium">{action.label}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};