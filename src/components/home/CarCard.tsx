import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, X, ChevronLeft, ChevronRight, Calendar, MapPin, Gauge, Fuel, Palette, Car, Building2, Info, Sparkles, ChevronUp, ShieldCheck } from "lucide-react";
import { jade, gold } from "@/data/mockData";
import { formatDistance } from "@/components/home/utils";
import PricingScore from "@/components/PricingScore";

interface CarCardProps {
  car?: any;
  onLike?: () => void;
  onPass?: () => void;
  onViewDetails?: () => void;
  onSwipeUp?: () => void;
  isDarkMode?: boolean;
  onScheduleTestDrive?: (car: any) => void;
  onViewDealerProfile?: (dealer: any) => void;
}

export const CarCard: React.FC<CarCardProps> = ({
  car,
  onLike = () => {},
  onPass = () => {},
  onViewDetails = () => {},
  onSwipeUp = () => {},
  isDarkMode = true,
  onScheduleTestDrive = () => {},
  onViewDealerProfile = () => {},
}) => {
  const [dragX, setDragX] = React.useState(0);
  const [dragY, setDragY] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  if (!car) return null;

  const images = car.images || [car.image];

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleDragEnd = (_: any, info: any) => {
    const threshold = 100;
    const verticalThreshold = 80;
    
    if (info.offset.y < -verticalThreshold) {
      onSwipeUp();
    } else if (info.offset.x > threshold) {
      onLike();
    } else if (info.offset.x < -threshold) {
      onPass();
    }
    
    setDragX(0);
    setDragY(0);
    setTimeout(() => setIsDragging(false), 100);
  };

  const handleClick = () => {
    if (!isDragging) {
      onViewDetails();
    }
  };

  const rotation = dragX / 10;
  const opacity = Math.abs(dragX) / 150;
  const upOpacity = Math.abs(dragY) / 100;

  return (
    <div 
      className="flex flex-col items-center justify-between min-h-screen px-4 py-8 transition-colors duration-300"
      style={{
        color: isDarkMode ? '#ffffff' : '#1a1a1a'
      }}
    >
      <div className="w-full max-w-lg flex flex-col gap-4 flex-1 flex items-center justify-center">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" color={gold} />
            <span 
              className="text-xs uppercase tracking-[0.2em]"
              style={{ color: isDarkMode ? '#a3a3af' : '#737373' }}
            >
              Carly Select
            </span>
          </div>
          <span 
            className="text-xs"
            style={{ color: isDarkMode ? '#737373' : '#a3a3af' }}
          >
            Swipe to discover
          </span>
        </div>

        <motion.div
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.7}
          onDragStart={() => setIsDragging(true)}
          onDrag={(_, info) => {
            setDragX(info.offset.x);
            setDragY(info.offset.y);
          }}
          onDragEnd={handleDragEnd}
          style={{ rotate: rotation }}
          whileDrag={{ scale: 1.02, cursor: "grabbing" }}
          className="cursor-grab relative"
        >
          {/* Like indicator */}
          {dragX > 50 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: Math.min(opacity, 1) }}
              className="absolute top-8 right-8 z-10 rounded-full border-4 px-6 py-3 text-2xl font-bold rotate-12 shadow-lg"
              style={{
                borderColor: jade,
                color: jade,
                backgroundColor: "rgba(0, 0, 0, 0.6)",
              }}
            >
              LIKE
            </motion.div>
          )}

          {/* Pass indicator */}
          {dragX < -50 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: Math.min(opacity, 1) }}
              className="absolute top-8 left-8 z-10 rounded-full border-4 px-6 py-3 text-2xl font-bold -rotate-12 shadow-lg"
              style={{
                borderColor: gold,
                color: gold,
                backgroundColor: "rgba(0, 0, 0, 0.6)",
              }}
            >
              PASS
            </motion.div>
          )}

          {/* Swipe Up indicator */}
          {dragY < -50 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: Math.min(upOpacity, 1) }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 rounded-2xl border-4 px-8 py-4 text-xl font-bold shadow-2xl flex flex-col items-center gap-2"
              style={{
                borderColor: jade,
                color: jade,
                backgroundColor: "rgba(0, 0, 0, 0.9)",
              }}
            >
              <ChevronUp className="w-8 h-8" />
              <div className="text-center">
                <div>QUICK ACTIONS</div>
                <div className="text-xs font-normal opacity-80">Text seller or save to list</div>
              </div>
            </motion.div>
          )}
          <Card 
            className="overflow-hidden shadow-2xl transition-all duration-300 max-w-sm w-full"
            style={{
              background: isDarkMode 
                ? 'linear-gradient(to bottom, rgba(23, 23, 23, 0.8), rgba(10, 10, 10, 0.9))'
                : 'linear-gradient(to bottom, rgba(255, 255, 255, 0.95), rgba(248, 249, 250, 0.95))',
              borderColor: isDarkMode ? 'rgba(64, 64, 64, 0.8)' : 'rgba(200, 200, 200, 0.8)',
              boxShadow: isDarkMode ? '0 25px 50px -12px rgba(0, 0, 0, 0.6)' : '0 25px 50px -12px rgba(0, 0, 0, 0.15)'
            }}
          >
          <CardContent className="p-0">
            <div className="relative aspect-[3/4] w-full cursor-pointer" onClick={handleClick}>
              <img
                src={images[currentImageIndex]}
                alt={`${car.make} ${car.model}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Social Proof Tags - Top Left */}
              <div className="absolute top-3 left-3 z-20 flex gap-2">
                {/* Likes Count */}
                <div 
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-md"
                  style={{
                    backgroundColor: 'rgba(0, 168, 107, 0.15)',
                    border: `1px solid ${jade}60`,
                  }}
                >
                  <Heart className="w-3 h-3" fill={jade} color={jade} />
                  <span className="text-xs font-semibold text-white">
                    {Math.floor(Math.random() * 50) + 10}
                  </span>
                </div>

                {/* Test Drive Count */}
                <div 
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-md"
                  style={{
                    backgroundColor: 'rgba(255, 215, 0, 0.15)',
                    border: `1px solid ${gold}60`,
                  }}
                >
                  <Calendar className="w-3 h-3" color={gold} />
                  <span className="text-xs font-semibold text-white">
                    {Math.floor(Math.random() * 15) + 3}
                  </span>
                </div>
              </div>

              {/* Certified Badge */}
              {car.isCertified && (
                <div 
                  className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md"
                  style={{
                    backgroundColor: `${jade}e6`,
                    border: `2px solid ${jade}`,
                    boxShadow: `0 0 15px ${jade}60`
                  }}
                >
                  <ShieldCheck className="w-4 h-4 text-white" />
                  <span className="text-sm font-bold text-white">Certified</span>
                </div>
              )}

              {/* Gallery Navigation */}
              {images.length > 1 && (
                <>
                  {/* Left Arrow */}
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                    style={{
                      backgroundColor: 'rgba(0, 0, 0, 0.5)',
                      border: `2px solid ${jade}`,
                      filter: 'drop-shadow(0 0 10px rgba(0, 168, 107, 0.7)) drop-shadow(0 0 20px rgba(0, 168, 107, 0.3))'
                    }}
                  >
                    <ChevronLeft className="w-4 h-4" style={{ color: jade }} />
                  </button>

                  {/* Right Arrow */}
                  <button
                    onClick={handleNextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                    style={{
                      backgroundColor: 'rgba(0, 0, 0, 0.5)',
                      border: `2px solid ${gold}`,
                      filter: 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.7)) drop-shadow(0 0 20px rgba(255, 215, 0, 0.3))'
                    }}
                  >
                    <ChevronRight className="w-4 h-4" style={{ color: gold }} />
                  </button>

                  {/* Image Indicators */}
                  <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                    {images.map((_: any, index: number) => (
                      <button
                        key={index}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentImageIndex(index);
                        }}
                        className="w-1.5 h-1.5 rounded-full transition-all"
                        style={{
                          backgroundColor: index === currentImageIndex ? jade : 'rgba(255, 255, 255, 0.4)',
                          width: index === currentImageIndex ? '20px' : '6px',
                        }}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* Pricing Score - Top Right (only essential badge) */}
              <div className="absolute top-4 right-4 z-20">
                <PricingScore 
                  carId={car.id}
                  price={car.price}
                  make={car.make}
                  model={car.model}
                  year={car.year}
                  compact={true}
                />
              </div>

              {/* Minimal bottom overlay with gradient */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent pt-32 pb-8 px-6">
                {/* Price and details at top of overlay */}
                <div className="flex items-center justify-between mb-auto">
                  <div className="flex items-center gap-3 text-sm text-neutral-300">
                    <span>{car.year}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {formatDistance(car.distance)}
                    </span>
                    <span>•</span>
                    <span>{formatDistance(car.mileage)}</span>
                  </div>
                  
                  <div className="text-3xl font-bold" style={{ color: gold }}>
                    {car.price}
                  </div>
                </div>

                {/* Quick action button */}
                <button
                  type="button"
                  onClick={onViewDetails}
                  className="text-sm text-neutral-300 hover:text-white transition-colors flex items-center gap-1.5 mb-6"
                >
                  <Info className="w-4 h-4" />
                  View Details
                </button>

                {/* Car title at absolute bottom with glow effect */}
                <div>
                  <h2 
                    className="text-5xl font-bold text-white mb-1"
                    style={{
                      textShadow: `0 0 20px rgba(255, 255, 255, 0.3), 0 0 40px rgba(255, 255, 255, 0.2), 0 0 60px rgba(255, 255, 255, 0.1)`
                    }}
                  >
                    {car.make}
                  </h2>
                  <p 
                    className="text-2xl text-neutral-400"
                  >
                    {car.model}
                  </p>
                  {car.trim && (
                    <p 
                      className="text-lg font-semibold mt-1"
                      style={{ color: jade }}
                    >
                      {car.trim}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        </motion.div>

        <div className="flex items-center justify-center gap-6 mt-4 mb-2">
          <Button
            variant="outline"
            size="icon"
            onClick={onPass}
            className="h-14 w-14 rounded-full border-2 border-[var(--gold)] bg-neutral-950/80 hover:bg-neutral-900/90 hover:border-[var(--gold)]/80 transition-all duration-200 shadow-lg shadow-black/70"
            style={{
              borderColor: gold,
              color: gold,
            }}
          >
            <X className="w-6 h-6" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={onScheduleTestDrive}
            className="h-12 w-12 rounded-full border-2 border-neutral-700 bg-neutral-950/80 hover:bg-neutral-900/90 hover:border-neutral-600 transition-all duration-200 shadow-lg shadow-black/70"
            style={{
              color: '#ffffff',
            }}
          >
            <Calendar className="w-5 h-5" />
          </Button>

          <Button
            size="lg"
            onClick={onLike}
            className="h-16 w-16 rounded-full hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group relative overflow-visible"
            style={{
              backgroundColor: jade,
              boxShadow: `0 0 20px ${jade}, 0 0 40px ${jade}80, 0 0 60px ${jade}40`,
              border: `2px solid ${jade}`,
            }}
          >
            <div 
              className="absolute inset-0 rounded-full animate-pulse"
              style={{
                backgroundColor: jade,
                filter: 'blur(15px)',
                opacity: 0.5,
              }}
            />
            <Heart 
              className="w-10 h-10 relative z-10 text-white group-hover:scale-125 transition-transform duration-300" 
              fill="none" 
              strokeWidth={2.5}
              style={{
                filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.8))'
              }}
            />
          </Button>
        </div>
      </div>
    </div>
  );
};
