import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, X, Calendar, MapPin, Gauge, Fuel, Palette, Car, Building2 } from "lucide-react";
import { jade, gold } from "@/data/mockData";

interface ListItemProps {
  car: any;
  isDarkMode: boolean;
  handleViewDetails: (car: any) => void;
  like: () => void;
  pass: () => void;
  onScheduleTestDrive?: (car: any) => void;
  onViewDealerProfile?: (dealer: any) => void;
}

export const ListItem: React.FC<ListItemProps> = ({ 
  car, 
  isDarkMode, 
  handleViewDetails, 
  like, 
  pass,
  onScheduleTestDrive,
  onViewDealerProfile
}) => {
  const [isRemoving, setIsRemoving] = useState(false);

  const handleLike = () => {
    setIsRemoving(true);
    setTimeout(() => {
      like();
    }, 300);
  };

  const handlePass = () => {
    setIsRemoving(true);
    setTimeout(() => {
      pass();
    }, 300);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: isRemoving ? 0 : 1, 
        y: isRemoving ? -20 : 0,
        scale: isRemoving ? 0.95 : 1
      }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="mb-4"
    >
      <Card 
        className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(31, 41, 55, 0.95) 100%)'
            : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(249, 250, 251, 0.95) 100%)',
          borderColor: isDarkMode ? 'rgba(75, 85, 99, 0.3)' : 'rgba(229, 231, 235, 0.5)'
        }}
        onClick={() => handleViewDetails(car)}
      >
        <CardContent className="p-0">
          <div className="flex flex-col sm:flex-row">
            <div className="relative w-full sm:w-48 h-48 sm:h-auto flex-shrink-0">
              <img 
                src={car.image} 
                alt={`${car.year} ${car.make} ${car.model}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 flex gap-2">
                <Badge 
                  className="text-xs font-semibold shadow-lg"
                  style={{ 
                    backgroundColor: jade,
                    color: 'white'
                  }}
                >
                  {car.condition}
                </Badge>
              </div>
            </div>
            
            <div className="flex-1 p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-bold" style={{ color: gold }}>
                    {car.year} {car.make} {car.model}
                  </h3>
                  {car.trim && (
                    <p className="text-xs font-semibold mt-0.5" style={{ color: jade }}>
                      {car.trim}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold" style={{ color: gold }}>
                    {car.price}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="flex items-center gap-1 text-sm" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  <Gauge className="w-4 h-4" style={{ color: jade }} />
                  <span className="font-medium">{car.mileage}</span>
                </div>
                <div className="flex items-center gap-1 text-sm" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  <Fuel className="w-4 h-4" style={{ color: jade }} />
                  <span className="font-medium">{car.fuelType}</span>
                </div>
                <div className="flex items-center gap-1 text-sm" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  <Car className="w-4 h-4" style={{ color: jade }} />
                  <span className="font-medium">{car.transmission}</span>
                </div>
                <div className="flex items-center gap-1 text-sm" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  <Palette className="w-4 h-4" style={{ color: jade }} />
                  <span className="font-medium">{car.exteriorColor}</span>
                </div>
              </div>

              {car.dealer && (
                <div className="mb-3 pb-3 border-b" style={{ borderColor: isDarkMode ? 'rgba(75, 85, 99, 0.3)' : 'rgba(229, 231, 235, 0.5)' }}>
                  <div className="flex items-center gap-2 text-sm" style={{ color: isDarkMode ? '#d1d5db' : '#4b5563' }}>
                    <Building2 className="w-4 h-4" style={{ color: jade }} />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewDealerProfile?.(car.dealer);
                      }}
                      className="hover:underline"
                      style={{ color: jade }}
                    >
                      {car.dealer.name}
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm mt-1" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                    <MapPin className="w-4 h-4" style={{ color: gold }} />
                    <span className="font-medium">{car.dealer?.location || car.location}</span>
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePass();
                  }}
                  size="sm"
                  className="flex-1"
                  style={{
                    backgroundColor: gold,
                    color: '#1a1a1a',
                    boxShadow: `0 0 20px ${gold}80, 0 0 40px ${gold}40`,
                    border: `2px solid ${gold}`
                  }}
                >
                  <X className="w-4 h-4 mr-1" />
                  Pass
                </Button>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLike();
                  }}
                  size="sm"
                  className="flex-1"
                  style={{
                    backgroundColor: jade,
                    color: '#ffffff',
                    boxShadow: `0 0 20px ${jade}80, 0 0 40px ${jade}40`,
                    border: `2px solid ${jade}`
                  }}
                >
                  <Heart className="w-4 h-4 mr-1" />
                  Like
                </Button>
                {onScheduleTestDrive && (
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      onScheduleTestDrive(car);
                    }}
                    size="sm"
                    variant="outline"
                    style={{
                      borderColor: jade,
                      color: jade
                    }}
                  >
                    <Calendar className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
