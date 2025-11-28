import { ShieldCheck, Heart, Users, Sparkles, TrendingUp, Brain, DollarSign, Target, Bell, MessageSquare, Camera, Mic, Moon, Wifi, Trophy, Award, Star, Zap, CreditCard, Calculator, Car, HandshakeIcon, BarChart3, Leaf, Home, FileText, MapPin, Headphones, GitCompare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const jade = "#00A86B";
const gold = "#FFD700";

interface UpcomingFeaturesProps {
  isDarkMode?: boolean;
}

export default function UpcomingFeatures({ isDarkMode = true }: UpcomingFeaturesProps) {
  const features = [
    {
      category: "Social & Discovery",
      color: jade,
      items: [
        { icon: Heart, name: "Match-style swipe", status: "✅ Live" },
        { icon: Users, name: "Social proof badges", status: "✅ Live" },
        { icon: Users, name: "Friend recommendations", status: "Coming Soon" },
        { icon: GitCompare, name: "Car comparison swipe", status: "✅ Live" },
        { icon: TrendingUp, name: "Hot right now", status: "Coming Soon" },
      ]
    },
    {
      category: "Smart Matching & AI",
      color: "#9333ea",
      items: [
        { icon: Brain, name: "AI personality quiz", status: "Planned" },
        { icon: DollarSign, name: "Budget optimizer", status: "Planned" },
        { icon: Target, name: "Lifestyle match score", status: "Planned" },
        { icon: Bell, name: "Predictive pricing alerts", status: "Planned" },
        { icon: MessageSquare, name: "Smart negotiation assistant", status: "Planned" },
      ]
    },
    {
      category: "Verification & Trust",
      color: gold,
      items: [
        { icon: ShieldCheck, name: "24-hour verification", status: "✅ Live" },
        { icon: ShieldCheck, name: "Carly Certified program", status: "✅ Live" },
        { icon: FileText, name: "Blockchain VIN history", status: "Coming Soon" },
        { icon: Camera, name: "Live video tours", status: "Coming Soon" },
        { icon: HandshakeIcon, name: "Escrow payment protection", status: "Coming Soon" },
      ]
    },
    {
      category: "Mobile-First Experience",
      color: "#06b6d4",
      items: [
        { icon: Camera, name: "AR car preview", status: "Planned" },
        { icon: Mic, name: "Voice search", status: "Planned" },
        { icon: Sparkles, name: "Gesture controls", status: "Planned" },
        { icon: Moon, name: "Dark mode", status: "✅ Live" },
        { icon: Wifi, name: "Offline mode", status: "Planned" },
      ]
    },
    {
      category: "Gamification",
      color: "#f59e0b",
      items: [
        { icon: Trophy, name: "Rewards program", status: "Coming Soon" },
        { icon: Award, name: "Achievement badges", status: "Coming Soon" },
        { icon: Star, name: "Leaderboard", status: "Coming Soon" },
        { icon: Zap, name: "Daily deals", status: "Coming Soon" },
      ]
    },
    {
      category: "Financial Tools",
      color: "#10b981",
      items: [
        { icon: CreditCard, name: "Instant pre-approval", status: "Planned" },
        { icon: Calculator, name: "Payment calculator + insurance", status: "Planned" },
        { icon: Car, name: "Trade-in instant offer", status: "Planned" },
        { icon: BarChart3, name: "Lease vs buy calculator", status: "Planned" },
        { icon: TrendingUp, name: "Credit score simulator", status: "Planned" },
      ]
    },
    {
      category: "Community Features",
      color: "#ec4899",
      items: [
        { icon: MessageSquare, name: "Buyer/seller chat", status: "✅ Live" },
        { icon: Users, name: "Group buying", status: "Coming Soon" },
        { icon: Users, name: "Car clubs", status: "Coming Soon" },
        { icon: MessageSquare, name: "Expert Q&A", status: "Coming Soon" },
        { icon: Star, name: "Review system", status: "Coming Soon" },
      ]
    },
    {
      category: "Unique Data & Insights",
      color: "#8b5cf6",
      items: [
        { icon: BarChart3, name: "Depreciation forecast", status: "Planned" },
        { icon: Calculator, name: "Maintenance cost estimator", status: "Planned" },
        { icon: ShieldCheck, name: "Insurance quote integration", status: "Planned" },
        { icon: DollarSign, name: "Fuel cost calculator", status: "Planned" },
        { icon: Leaf, name: "Environmental impact score", status: "Planned" },
      ]
    },
    {
      category: "Convenience Features",
      color: "#14b8a6",
      items: [
        { icon: Home, name: "Home test drives", status: "Coming Soon" },
        { icon: FileText, name: "Virtual paperwork", status: "Coming Soon" },
        { icon: MapPin, name: "Delivery tracking", status: "Coming Soon" },
        { icon: Headphones, name: "Concierge service", status: "Coming Soon" },
        { icon: GitCompare, name: "Multi-car comparison", status: "Coming Soon" },
      ]
    },
  ];

  return (
    <div 
      className="min-h-screen p-6 overflow-auto"
      style={{
        backgroundColor: isDarkMode ? '#0a0a0a' : '#f5f5f5'
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ 
            background: `linear-gradient(135deg, ${jade} 0%, ${gold} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Carly's Unique Features
          </h1>
          <p className="text-neutral-400 text-lg">
            Features that AutoTrader & CarGurus don't have
          </p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <Badge style={{ backgroundColor: jade, color: "#fff" }}>✅ Live</Badge>
            <Badge style={{ backgroundColor: gold, color: "#1a1a1a" }}>Coming Soon</Badge>
            <Badge style={{ backgroundColor: "#6b7280", color: "#fff" }}>Planned</Badge>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((category, idx) => (
            <Card 
              key={idx}
              style={{
                backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(255, 255, 255, 0.9)',
                borderColor: isDarkMode ? '#404040' : '#e5e5e5'
              }}
              className="hover:border-neutral-600 transition-all"
            >
              <CardHeader className="pb-3">
                <CardTitle 
                  className="text-lg font-bold flex items-center gap-2"
                  style={{ color: category.color }}
                >
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {category.items.map((item, itemIdx) => {
                  const Icon = item.icon;
                  const isLive = item.status === "✅ Live";
                  const isComingSoon = item.status === "Coming Soon";
                  
                  return (
                    <div 
                      key={itemIdx}
                      className="flex items-center gap-2 p-2 rounded-lg transition-all"
                      style={{
                        backgroundColor: isDarkMode ? 'rgba(10, 10, 10, 0.5)' : 'rgba(245, 245, 245, 0.5)',
                        boxShadow: isLive 
                          ? `0 0 8px ${jade}80, 0 0 16px ${jade}40` 
                          : isComingSoon 
                          ? `0 0 8px ${gold}80, 0 0 16px ${gold}40` 
                          : `0 0 10px rgba(255, 255, 255, 0.4), 0 0 20px rgba(255, 255, 255, 0.2)`
                      }}
                    >
                      <Icon 
                        className="w-4 h-4 flex-shrink-0" 
                        style={{ color: category.color }}
                      />
                      <span 
                        className="text-sm"
                        style={{ color: isDarkMode ? '#e5e5e5' : '#1a1a1a' }}
                      >
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <Card 
            className="border-green-700"
            style={{
              background: isDarkMode 
                ? 'linear-gradient(135deg, rgba(0, 100, 0, 0.2) 0%, rgba(0, 80, 0, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(0, 168, 107, 0.1) 0%, rgba(0, 150, 90, 0.05) 100%)'
            }}
          >
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold" style={{ color: jade }}>8</div>
              <div className="text-sm text-neutral-400">Live Features</div>
            </CardContent>
          </Card>
          <Card 
            className="border-yellow-700"
            style={{
              background: isDarkMode
                ? 'linear-gradient(135deg, rgba(139, 92, 0, 0.2) 0%, rgba(120, 80, 0, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(230, 194, 0, 0.05) 100%)'
            }}
          >
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold" style={{ color: gold }}>13</div>
              <div className="text-sm text-neutral-400">Coming Soon</div>
            </CardContent>
          </Card>
          <Card 
            className="border-gray-700"
            style={{
              background: isDarkMode
                ? 'linear-gradient(135deg, rgba(60, 60, 60, 0.2) 0%, rgba(40, 40, 40, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(150, 150, 150, 0.1) 0%, rgba(120, 120, 120, 0.05) 100%)'
            }}
          >
            <CardContent className="pt-6 text-center">
              <div 
                className="text-3xl font-bold"
                style={{ color: isDarkMode ? '#d4d4d4' : '#525252' }}
              >
                23
              </div>
              <div className="text-sm text-neutral-400">Planned</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
