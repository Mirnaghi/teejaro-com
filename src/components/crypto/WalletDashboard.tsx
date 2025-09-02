import { VirtualCard } from "./VirtualCard";
import { PortfolioOverview } from "./PortfolioOverview";
import { QuickActions } from "./QuickActions";
import { RecentTransactions } from "./RecentTransactions";
import { Logo } from "@/components/ui/logo";
import { Bell, User, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

export const WalletDashboard = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <Logo width={36} height={36} />
          <div>
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              TJR
            </h1>
            <p className="text-sm text-muted-foreground">Good morning, Alex</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Bell className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Settings className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <User className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 space-y-6 max-w-md mx-auto">
        {/* Virtual Card */}
        <VirtualCard />

        {/* Quick Actions */}
        <QuickActions />

        {/* Portfolio Overview */}
        <PortfolioOverview />

        {/* Recent Transactions */}
        <RecentTransactions />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50 p-4">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <Button variant="ghost" className="flex flex-col items-center gap-1 h-auto py-2">
            <Logo width={32} height={32} />
            <span className="text-xs">Wallet</span>
          </Button>
          <Button variant="ghost" className="flex flex-col items-center gap-1 h-auto py-2">
            <div className="w-6 h-6 rounded-full bg-muted"></div>
            <span className="text-xs">Cards</span>
          </Button>
          <Button variant="ghost" className="flex flex-col items-center gap-1 h-auto py-2">
            <div className="w-6 h-6 rounded-full bg-muted"></div>
            <span className="text-xs">Invest</span>
          </Button>
          <Button variant="ghost" className="flex flex-col items-center gap-1 h-auto py-2">
            <div className="w-6 h-6 rounded-full bg-muted"></div>
            <span className="text-xs">Profile</span>
          </Button>
        </div>
      </nav>
    </div>
  );
};