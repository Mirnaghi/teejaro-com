import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";

const portfolioData = {
  totalValue: 45678.32,
  change24h: 5.7,
  assets: [
    { name: "Bitcoin", symbol: "BTC", balance: 0.5432, value: 28456.78, change: 3.2 },
    { name: "Ethereum", symbol: "ETH", balance: 12.84, value: 15234.56, change: -1.8 },
    { name: "USDC", symbol: "USDC", balance: 1987.98, value: 1987.98, change: 0.01 }
  ]
};

export const PortfolioOverview = () => {
  const isPositive = portfolioData.change24h > 0;

  return (
    <div className="space-y-4">
      {/* Total Portfolio Value */}
      <Card className="bg-gradient-card border-border/50 shadow-glow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-muted-foreground">Total Portfolio</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-foreground">
                ${portfolioData.totalValue.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-1">
                {isPositive ? (
                  <TrendingUp className="w-4 h-4 text-success" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-destructive" />
                )}
                <span className={`text-sm font-medium ${isPositive ? 'text-success' : 'text-destructive'}`}>
                  {isPositive ? '+' : ''}{portfolioData.change24h}%
                </span>
                <span className="text-sm text-muted-foreground">24h</span>
              </div>
            </div>
            <DollarSign className="w-8 h-8 text-primary opacity-50" />
          </div>
        </CardContent>
      </Card>

      {/* Asset List */}
      <Card className="bg-gradient-card border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Your Assets</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {portfolioData.assets.map((asset) => (
            <div key={asset.symbol} className="flex items-center justify-between p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                  <span className="text-sm font-bold text-white">
                    {asset.symbol.substring(0, 2)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{asset.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {asset.balance} {asset.symbol}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-foreground">
                  ${asset.value.toLocaleString()}
                </p>
                <div className="flex items-center gap-1">
                  {asset.change > 0 ? (
                    <TrendingUp className="w-3 h-3 text-success" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-destructive" />
                  )}
                  <span className={`text-xs ${asset.change > 0 ? 'text-success' : 'text-destructive'}`}>
                    {asset.change > 0 ? '+' : ''}{asset.change}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};