import React, { useState } from "react";
import { TrendingDown, TrendingUp, Bell, BellOff, Info } from "lucide-react";
import { jade, gold } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface PricingScoreProps {
  carId: number;
  price: string;
  make: string;
  model: string;
  year: number;
  compact?: boolean;
}

const PricingScore = ({ 
  carId, 
  price, 
  make, 
  model, 
  year,
  compact = false 
}: PricingScoreProps) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  // Calculate pricing score (0-100)
  const calculatePricingScore = () => {
    // Simulate pricing analysis based on car ID
    const scores = [92, 78, 85, 88, 95, 72, 81, 90, 76, 83];
    return scores[carId % scores.length];
  };

  // Check if price dropped recently
  const hasPriceDrop = () => {
    // Simulate price drops for some cars
    return carId % 3 === 0;
  };

  // Calculate market comparison
  const getMarketComparison = () => {
    const score = calculatePricingScore();
    if (score >= 90) return { text: "Excellent Deal", color: jade, trend: "down" };
    if (score >= 80) return { text: "Good Price", color: jade, trend: "down" };
    if (score >= 70) return { text: "Fair Price", color: gold, trend: "neutral" };
    return { text: "Above Market", color: "#ef4444", trend: "up" };
  };

  const score = calculatePricingScore();
  const priceDrop = hasPriceDrop();
  const marketComparison = getMarketComparison();
  const priceDropAmount = priceDrop ? Math.floor(Math.random() * 3000) + 500 : 0;

  const toggleNotifications = () => {
    setNotificationsEnabled(!notificationsEnabled);
    // In a real app, this would save the preference
  };

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        {/* Compact Score Badge */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-md cursor-pointer"
                style={{
                  backgroundColor: `${marketComparison.color}20`,
                  border: `1px solid ${marketComparison.color}60`,
                }}
              >
                {marketComparison.trend === "down" ? (
                  <TrendingDown className="w-3 h-3" style={{ color: marketComparison.color }} />
                ) : (
                  <TrendingUp className="w-3 h-3" style={{ color: marketComparison.color }} />
                )}
                <span className="text-xs font-bold text-white">{score}</span>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs font-semibold">{marketComparison.text}</p>
              <p className="text-xs text-neutral-400">
                {score >= 80 ? `${score - 70}% below market average` : "Compare to similar listings"}
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {/* Price Drop Badge */}
        {priceDrop && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div
                  className="flex items-center gap-1 px-2.5 py-1 rounded-full backdrop-blur-md animate-pulse cursor-pointer"
                  style={{
                    backgroundColor: "rgba(239, 68, 68, 0.2)",
                    border: "1px solid rgba(239, 68, 68, 0.6)",
                  }}
                >
                  <TrendingDown className="w-3 h-3 text-red-400" />
                  <span className="text-xs font-bold text-red-400">-${priceDropAmount}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs font-semibold">Price dropped recently!</p>
                <p className="text-xs text-neutral-400">Save ${priceDropAmount} from original price</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    );
  }

  return (
    <div className="bg-neutral-900/80 backdrop-blur-md border border-neutral-800 rounded-xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-white">Pricing Analysis</h3>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Info className="w-4 h-4 text-neutral-500" />
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p className="text-xs">
                  Our pricing score compares this listing to similar {year} {make} {model} vehicles
                  in your area, considering mileage, condition, and current market trends.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* Notification Toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleNotifications}
          className="h-8 px-2"
        >
          {notificationsEnabled ? (
            <Bell className="w-4 h-4" style={{ color: jade }} />
          ) : (
            <BellOff className="w-4 h-4 text-neutral-500" />
          )}
        </Button>
      </div>

      {/* Score Display */}
      <div className="flex items-center gap-4 mb-3">
        <div className="flex-1">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-bold" style={{ color: marketComparison.color }}>
              {score}
            </span>
            <span className="text-sm text-neutral-400">/100</span>
          </div>
          <p className="text-sm font-medium" style={{ color: marketComparison.color }}>
            {marketComparison.text}
          </p>
        </div>

        {/* Trend Icon */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            backgroundColor: `${marketComparison.color}20`,
            border: `2px solid ${marketComparison.color}`,
          }}
        >
          {marketComparison.trend === "down" ? (
            <TrendingDown className="w-6 h-6" style={{ color: marketComparison.color }} />
          ) : (
            <TrendingUp className="w-6 h-6" style={{ color: marketComparison.color }} />
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden mb-3">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${score}%`,
            backgroundColor: marketComparison.color,
            boxShadow: `0 0 10px ${marketComparison.color}`,
          }}
        />
      </div>

      {/* Market Insights */}
      <div className="space-y-2 text-xs text-neutral-400">
        <div className="flex justify-between">
          <span>vs. Market Average</span>
          <span className="font-semibold" style={{ color: marketComparison.color }}>
            {score >= 80 ? `-${score - 70}%` : `+${100 - score}%`}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Similar Listings</span>
          <span className="text-white font-medium">{Math.floor(Math.random() * 20) + 5} found</span>
        </div>
      </div>

      {/* Price Drop Alert */}
      {priceDrop && (
        <div
          className="mt-3 p-3 rounded-lg border animate-pulse"
          style={{
            backgroundColor: "rgba(239, 68, 68, 0.1)",
            borderColor: "rgba(239, 68, 68, 0.3)",
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            <TrendingDown className="w-4 h-4 text-red-400" />
            <span className="text-sm font-semibold text-red-400">Price Drop Alert!</span>
          </div>
          <p className="text-xs text-neutral-300">
            This car's price dropped by <span className="font-bold text-red-400">${priceDropAmount}</span> in
            the last 7 days. Act fast!
          </p>
        </div>
      )}

      {/* Notification Status */}
      {notificationsEnabled && (
        <div className="mt-3 flex items-center gap-2 text-xs" style={{ color: jade }}>
          <Bell className="w-3 h-3" />
          <span>You'll be notified of price changes</span>
        </div>
      )}
    </div>
  );
};

export default PricingScore;
