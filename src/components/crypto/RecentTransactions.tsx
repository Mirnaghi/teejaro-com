import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownLeft, RefreshCw } from "lucide-react";

const transactions = [
  {
    id: 1,
    type: "send",
    description: "Sent to Sarah Wilson",
    amount: -250.00,
    currency: "USD",
    time: "2 hours ago",
    status: "completed"
  },
  {
    id: 2,
    type: "receive",
    description: "Received Bitcoin",
    amount: 0.0043,
    currency: "BTC",
    time: "5 hours ago",
    status: "completed"
  },
  {
    id: 3,
    type: "exchange",
    description: "ETH → USDC",
    amount: 1847.32,
    currency: "USDC",
    time: "1 day ago",
    status: "completed"
  },
  {
    id: 4,
    type: "receive",
    description: "Salary deposit",
    amount: 3200.00,
    currency: "USD",
    time: "3 days ago",
    status: "completed"
  }
];

const getTransactionIcon = (type: string) => {
  switch (type) {
    case "send":
      return <ArrowUpRight className="w-4 h-4 text-destructive" />;
    case "receive":
      return <ArrowDownLeft className="w-4 h-4 text-success" />;
    case "exchange":
      return <RefreshCw className="w-4 h-4 text-accent" />;
    default:
      return <ArrowUpRight className="w-4 h-4" />;
  }
};

const getAmountColor = (type: string) => {
  switch (type) {
    case "send":
      return "text-destructive";
    case "receive":
      return "text-success";
    case "exchange":
      return "text-accent";
    default:
      return "text-foreground";
  }
};

export const RecentTransactions = () => {
  return (
    <Card className="bg-gradient-card border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center">
                {getTransactionIcon(transaction.type)}
              </div>
              <div>
                <p className="font-medium text-foreground">{transaction.description}</p>
                <p className="text-sm text-muted-foreground">{transaction.time}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`font-semibold ${getAmountColor(transaction.type)}`}>
                {transaction.type === "send" ? "-" : "+"}
                {transaction.currency === "BTC" || transaction.currency === "ETH" 
                  ? transaction.amount.toFixed(4) 
                  : transaction.amount.toLocaleString()
                } {transaction.currency}
              </p>
              <p className="text-xs text-muted-foreground capitalize">{transaction.status}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};