import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Logo } from "@/components/ui/logo";
import { 
  CreditCard, 
  Globe, 
  TrendingUp, 
  Shield, 
  Zap, 
  ArrowRight,
  Check,
  Star
} from "lucide-react";
import { Link } from "react-router-dom";
import appScreensMockup from "@/assets/app-screens-mockup.jpg";
import { useEffect } from "react";

const features = [
  {
    icon: CreditCard,
    title: "Virtual Cards",
    description: "Generate secure virtual cards instantly for online payments and subscriptions"
  },
  {
    icon: Globe,
    title: "Borderless Payments",
    description: "Send and receive money globally with minimal fees and instant settlements"
  },
  {
    icon: TrendingUp,
    title: "Smart Investments",
    description: "Diversify your portfolio with crypto, stocks, and traditional assets"
  },
  {
    icon: Shield,
    title: "Bank-Grade Security",
    description: "Multi-layer encryption and biometric authentication keep your funds safe"
  }
];

const benefits = [
  "Zero monthly fees",
  "Real-time notifications",
  "Multi-currency support",
  "24/7 customer support",
  "Advanced analytics",
  "Mobile & web access"
];

export const Landing = () => {
  useEffect(() => {
    console.log("Landing component mounted successfully");
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 py-0 border-b border-border/50">
        <div className="flex items-center gap-2">
          <Logo width={88} height={88} />
          {/* <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            TJR
          </h1> */}
        </div>
        <div className="flex items-center gap-4">
          <Link to="/app">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link to="/app">
            <Button variant="primary">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-20 text-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-gradient-primary opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-accent opacity-10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            The Future of
            <span className="bg-gradient-primary bg-clip-text text-transparent block">
              Digital Finance
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience seamless crypto and traditional banking with virtual cards, 
            borderless payments, and intelligent investment solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/app">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Watch Demo
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center justify-center gap-2 mt-12 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              ))}
            </div>
            <span>Trusted by 50,000+ users worldwide</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Everything You Need in One App
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Combine the power of traditional banking with cutting-edge crypto features
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gradient-card border-border/50 shadow-glow-card hover:shadow-glow-primary/20 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-primary mx-auto mb-4 flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Choose TJR?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Built for the modern financial landscape with features that traditional banks can't match.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-success flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Card className="bg-gradient-card border-border/50 shadow-glow-card transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <CardContent className="p-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Total Balance</span>
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-3xl font-bold">$47,832.50</div>
                    <div className="flex items-center gap-2 text-success">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm">+12.5% this month</span>
                    </div>
                    <div className="pt-4 border-t border-border/50">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-sm font-semibold">BTC</div>
                          <div className="text-xs text-muted-foreground">0.5432</div>
                        </div>
                        <div>
                          <div className="text-sm font-semibold">ETH</div>
                          <div className="text-xs text-muted-foreground">12.84</div>
                        </div>
                        <div>
                          <div className="text-sm font-semibold">USD</div>
                          <div className="text-xs text-muted-foreground">$2,847</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="px-6 py-20 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Take TJR Everywhere
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Experience the full power of your crypto wallet on your mobile device. 
                Manage your portfolio, make payments, and track investments on the go.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span>Instant notifications for all transactions</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span>Biometric authentication & security</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span>Offline access to your wallet data</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" size="lg" className="flex items-center gap-2">
                  <Logo width={32} height={32} />
                  <div className="text-left">
                    <div className="text-xs text-muted-foreground">Download on the</div>
                    <div className="font-semibold">App Store</div>
                  </div>
                </Button>
                <Button variant="outline" size="lg" className="flex items-center gap-2">
                  <Logo width={32} height={32} />
                  <div className="text-left">
                    <div className="text-xs text-muted-foreground">Get it on</div>
                    <div className="font-semibold">Google Play</div>
                  </div>
                </Button>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="relative z-10">
                <img 
                  src={appScreensMockup} 
                  alt="TJR mobile app screens showing crypto wallet interface"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
              {/* Background decoration */}
              <div className="absolute -top-8 -right-8 w-72 h-72 bg-gradient-primary opacity-10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-8 -left-8 w-56 h-56 bg-gradient-accent opacity-10 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Finances?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of users who've already made the switch to smarter, faster, and more secure financial management.
          </p>
          <Link to="/app">
            <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Logo width={88} height={88} />
              {/* <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                TJR
              </span> */}
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span>© 2024 TJR. All rights reserved.</span>
              <a href="#" className="hover:text-foreground">Privacy</a>
              <a href="#" className="hover:text-foreground">Terms</a>
              <a href="#" className="hover:text-foreground">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;