import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Heart,
  X,
  Info,
  MapPin,
  Gauge,
  Fuel,
  Car,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Calendar,
  FileText,
} from "lucide-react";
import { motion } from "framer-motion";
import TestDriveScheduler from "@/components/TestDriveScheduler";
import PricingScore from "@/components/PricingScore";
import CarfaxButton from "@/components/CarfaxButton";
import { mockCar, jade, gold } from "@/data/mockData";

// Design 1: Minimalist Card with Side-by-Side Layout
export const MinimalistCardDesign = () => {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [showScheduler, setShowScheduler] = React.useState(false);
  const images = mockCar.images;

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-neutral-950 p-6 flex items-center justify-center">
      <div className="w-full max-w-5xl">
        <Card className="overflow-hidden border-neutral-800 bg-neutral-900/50 backdrop-blur">
          <CardContent className="p-0">
            <div className="flex flex-col md:flex-row">
              {/* Image Section */}
              <div className="relative md:w-3/5 aspect-[16/10] md:aspect-auto">
                <img
                  src={images[currentImageIndex]}
                  alt={`${mockCar.make} ${mockCar.model}`}
                  className="h-full w-full object-cover"
                />

                {/* Gallery Navigation */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all hover:scale-110"
                      style={{
                        backgroundColor: "rgba(0, 0, 0, 0.5)",
                        border: `2px solid ${jade}`,
                      }}
                    >
                      <ChevronLeft
                        className="w-4 h-4"
                        style={{ color: jade }}
                      />
                    </button>

                    <button
                      onClick={handleNextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all hover:scale-110"
                      style={{
                        backgroundColor: "rgba(0, 0, 0, 0.5)",
                        border: `2px solid ${gold}`,
                      }}
                    >
                      <ChevronRight
                        className="w-4 h-4"
                        style={{ color: gold }}
                      />
                    </button>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                      {images.map((_, index) => (
                        <button
                          key={index}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndex(index);
                          }}
                          className="w-1.5 h-1.5 rounded-full transition-all"
                          style={{
                            backgroundColor:
                              index === currentImageIndex
                                ? jade
                                : "rgba(255, 255, 255, 0.4)",
                            width: index === currentImageIndex ? "20px" : "6px",
                          }}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Details Section */}
              <div className="md:w-2/5 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-4 h-4" style={{ color: gold }} />
                    <span className="text-xs uppercase tracking-widest text-neutral-400">
                      Featured
                    </span>
                  </div>

                  <h2 className="text-4xl font-bold text-white mb-2">
                    {mockCar.make}
                  </h2>
                  <p className="text-2xl text-neutral-400 mb-4">
                    {mockCar.model}
                  </p>

                  <div
                    className="text-4xl font-bold mb-6"
                    style={{ color: gold }}
                  >
                    {mockCar.price}
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-neutral-300">
                      <Gauge className="w-5 h-5" style={{ color: jade }} />
                      <span>{mockCar.mileage}</span>
                    </div>
                    <div className="flex items-center gap-3 text-neutral-300">
                      <MapPin className="w-5 h-5" style={{ color: jade }} />
                      <span>{mockCar.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-neutral-300">
                      <Fuel className="w-5 h-5" style={{ color: jade }} />
                      <span>{mockCar.fuelType}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {mockCar.specs.map((spec) => (
                      <span
                        key={spec}
                        className="px-3 py-1.5 rounded-full text-xs border"
                        style={{
                          borderColor: jade,
                          color: jade,
                          backgroundColor: "rgba(0, 168, 107, 0.1)",
                        }}
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 mt-3 text-xs text-neutral-400">
                    <span>VIN: <span className="font-mono">{mockCar.vin}</span></span>
                    <span>•</span>
                    <span>Stock: {mockCar.stockNumber}</span>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button
                    variant="outline"
                    className="flex-1 h-12 rounded-full border-2 hover:scale-105 active:scale-95 transition-all duration-300"
                    style={{
                      borderColor: gold,
                      color: gold,
                      backgroundColor: "transparent",
                    }}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 h-12 rounded-full border-2 border-neutral-700 text-white hover:scale-105 active:scale-95 transition-all duration-300"
                    onClick={() => setShowScheduler(true)}
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Test Drive
                  </Button>
                  <Button
                    className="flex-1 h-12 rounded-full bg-gradient-to-br from-emerald-400 via-emerald-500 to-green-600 shadow-[0_8px_32px_rgba(0,168,107,0.4)] hover:shadow-[0_12px_48px_rgba(0,168,107,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-emerald-300/50"
                    style={{
                      color: "white",
                    }}
                  >
                    <Heart 
                      className="w-5 h-5" 
                      fill="white" 
                      strokeWidth={0}
                      style={{
                        filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.8)) drop-shadow(0 0 12px rgba(0,168,107,0.6))'
                      }}
                    />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <TestDriveScheduler
        isOpen={showScheduler}
        onClose={() => setShowScheduler(false)}
        car={mockCar}
      />
    </div>
  );
};

// Design 2: Compact Grid Card
export const CompactGridCardDesign = () => {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [showScheduler, setShowScheduler] = React.useState(false);
  const images = mockCar.images;

  return <></>;
};

// Design 3: Magazine-Style Card
export const MagazineCardDesign = () => {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [showScheduler, setShowScheduler] = React.useState(false);
  const images = mockCar.images;

  return (
    <div className="min-h-screen bg-neutral-950 p-6 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <Card className="overflow-hidden border-neutral-800 bg-neutral-900/50 backdrop-blur">
          <CardContent className="p-0">
            {/* Large Image */}
            <div className="relative aspect-[16/9]">
              <img
                src={images[currentImageIndex]}
                alt={`${mockCar.make} ${mockCar.model}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: `rgba(0, 168, 107, 0.2)`,
                          border: `1px solid ${jade}`,
                          color: jade,
                        }}
                      >
                        {mockCar.year}
                      </div>
                      <div className="px-3 py-1 rounded-full text-xs font-medium bg-black/40 text-neutral-300 backdrop-blur">
                        {mockCar.location}
                      </div>
                    </div>

                    <h2 className="text-5xl font-bold text-white mb-2">
                      {mockCar.make}
                    </h2>
                    <p className="text-3xl text-neutral-300 mb-4">
                      {mockCar.model}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {mockCar.specs.map((spec) => (
                        <span
                          key={spec}
                          className="px-3 py-1.5 rounded-full text-sm border border-white/20 bg-black/40 text-white backdrop-blur"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="text-right">
                    <div
                      className="text-5xl font-bold mb-2"
                      style={{ color: gold }}
                    >
                      {mockCar.price}
                    </div>
                    <div className="text-sm text-neutral-400">
                      {mockCar.mileage}
                    </div>
                  </div>
                </div>

                {/* Action Bar */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1 h-14 rounded-full border-2 text-base font-medium hover:scale-105 active:scale-95 transition-all duration-300"
                    style={{
                      borderColor: gold,
                      color: gold,
                      backgroundColor: "transparent",
                    }}
                  >
                    <X className="w-5 h-5 mr-2" />
                    Pass
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1 h-14 rounded-full border-2 border-neutral-700 text-white text-base font-medium hover:scale-105 active:scale-95 transition-all duration-300"
                    onClick={() => setShowScheduler(true)}
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Test Drive
                  </Button>
                  <Button
                    size="lg"
                    className="flex-1 h-14 rounded-full text-base font-medium bg-gradient-to-br from-emerald-400 via-emerald-500 to-green-600 shadow-[0_8px_32px_rgba(0,168,107,0.4)] hover:shadow-[0_12px_48px_rgba(0,168,107,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-emerald-300/50"
                    style={{
                      color: "white",
                    }}
                  >
                    <Heart
                      className="w-5 h-5 mr-2"
                      fill="white"
                      strokeWidth={0}
                    />
                    Like
                  </Button>
                </div>
              </div>

              {/* Image Indicators */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex(index);
                    }}
                    className="w-1.5 h-1.5 rounded-full transition-all"
                    style={{
                      backgroundColor:
                        index === currentImageIndex
                          ? gold
                          : "rgba(255, 255, 255, 0.4)",
                      width: index === currentImageIndex ? "20px" : "6px",
                    }}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <TestDriveScheduler
        isOpen={showScheduler}
        onClose={() => setShowScheduler(false)}
        car={mockCar}
      />
    </div>
  );
};

// COMMENTED OUT - Split Screen Card Design
// interface SplitScreenCardDesignProps {
//   car?: typeof mockCar;
//   onLike?: () => void;
//   onPass?: () => void;
// }
// 
// export const SplitScreenCardDesign = ({ 
//   car = mockCar, 
//   onLike, 
//   onPass 
// }: SplitScreenCardDesignProps) => {
//   const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
//   const [showScheduler, setShowScheduler] = React.useState(false);
//   const images = car?.images || [car?.image] || mockCar.images;
// 
//   return (
//     <div className="min-h-screen bg-neutral-950 flex flex-col md:flex-row">
//       {/* Left Side - Image */}
//       <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-screen">
//         <img
//           src={images[currentImageIndex]}
//           alt={`${car.make} ${car.model}`}
//           className="h-full w-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-transparent to-neutral-950/50" />
// 
//         {/* Image Indicators */}
//         <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 flex gap-2">
//           {images.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentImageIndex(index)}
//               className="w-8 md:w-12 h-1 rounded-full transition-all"
//               style={{
//                 backgroundColor:
//                   index === currentImageIndex
//                     ? gold
//                     : "rgba(255, 255, 255, 0.3)",
//               }}
//             />
//           ))}
//         </div>
//       </div>
//       {/* Right Side - Details */}
//       <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-8 lg:p-12">
//         <div className="max-w-lg w-full">
//           <div className="flex items-center gap-2 mb-4 md:mb-6">
//             <div
//               className="w-8 md:w-12 h-1 rounded-full"
//               style={{ backgroundColor: jade }}
//             />
//             <span className="text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] text-neutral-500">
//               Premium Selection
//             </span>
//           </div>
// 
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 md:mb-3">
//             {car.make}
//           </h1>
//           <p className="text-2xl md:text-3xl text-neutral-400 mb-6 md:mb-8">
//             {car.model}
//           </p>
// 
//           <div className="flex items-baseline gap-3 md:gap-4 mb-6 md:mb-8">
//             <div
//               className="text-3xl md:text-4xl lg:text-5xl font-bold"
//               style={{ color: gold }}
//             >
//               {car.price}
//             </div>
//             <div className="text-base md:text-lg text-neutral-500">
//               {car.year}
//             </div>
//           </div>
// 
//           <div className="space-y-3 md:space-y-4 mb-8 md:mb-10">
//             <div className="flex items-center justify-between py-2 md:py-3 border-b border-neutral-800">
//               <span className="text-sm md:text-base text-neutral-400">
//                 Mileage
//               </span>
//               <span className="text-sm md:text-base text-white font-medium">
//                 {car.mileage}
//               </span>
//             </div>
//             <div className="flex items-center justify-between py-2 md:py-3 border-b border-neutral-800">
//               <span className="text-sm md:text-base text-neutral-400">
//                 Location
//               </span>
//               <span className="text-sm md:text-base text-white font-medium">
//                 {car.location}
//               </span>
//             </div>
//             <div className="flex items-center justify-between py-2 md:py-3 border-b border-neutral-800">
//               <span className="text-sm md:text-base text-neutral-400">
//                 Fuel Type
//               </span>
//               <span className="text-sm md:text-base text-white font-medium">
//                 {car.fuelType}
//               </span>
//             </div>
//           </div>
// 
//           <div className="flex gap-2 md:gap-3">
//             <Button
//               variant="outline"
//               size="lg"
//               className="flex-1 h-12 md:h-14 rounded-full border-2 hover:scale-105 active:scale-95 transition-all duration-300"
//               style={{
//                 borderColor: gold,
//                 color: gold,
//                 backgroundColor: "transparent",
//               }}
//               onClick={onPass}
//             >
//               <X className="w-4 md:w-5 h-4 md:h-5" />
//             </Button>
//             <Button
//               variant="outline"
//               size="lg"
//               className="flex-1 h-12 md:h-14 rounded-full border-2 border-neutral-700 text-white text-sm md:text-base font-medium hover:scale-105 active:scale-95 transition-all duration-300"
//               onClick={() => setShowScheduler(true)}
//             >
//               <Calendar className="w-4 md:w-5 h-4 md:h-5 mr-2" />
//               Test Drive
//             </Button>
//             <Button
//               size="lg"
//               className="flex-[2] h-12 md:h-14 rounded-full text-sm md:text-base font-medium bg-gradient-to-br from-emerald-400 via-emerald-500 to-green-600 shadow-[0_8px_32px_rgba(0,168,107,0.4)] hover:shadow-[0_12px_48px_rgba(0,168,107,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-emerald-300/50"
//               style={{
//                 color: "white",
//               }}
//               onClick={onLike}
//             >
//               <Heart
//                 className="w-4 md:w-5 h-4 md:h-5 mr-2"
//                 fill="white"
//                 strokeWidth={0}
//               />
//               Save
//             </Button>
//           </div>
//         </div>
//       </div>
//       <TestDriveScheduler
//         isOpen={showScheduler}
//         onClose={() => setShowScheduler(false)}
//         car={car}
//       />
//     </div>
//   );
// };

// Design 5: Stacked Card with Floating Actions
export const StackedFloatingCardDesign = () => {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [showScheduler, setShowScheduler] = React.useState(false);
  const images = mockCar.images;

  return (
    <div className="min-h-screen bg-neutral-950 p-6 flex items-center justify-center">
      <div className="w-full max-w-2xl relative">
        {/* Background Cards for Stack Effect */}
        <div className="absolute inset-0 translate-y-4 scale-95 opacity-30">
          <Card className="w-full h-full border-neutral-800 bg-neutral-900" />
        </div>
        <div className="absolute inset-0 translate-y-2 scale-[0.97] opacity-50">
          <Card className="w-full h-full border-neutral-800 bg-neutral-900" />
        </div>

        {/* Main Card */}
        <Card className="relative overflow-hidden border-neutral-800 bg-neutral-900 shadow-2xl">
          <CardContent className="p-0">
            <div className="relative aspect-[3/4]">
              <img
                src={images[currentImageIndex]}
                alt={`${mockCar.make} ${mockCar.model}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

              {/* Floating Top Badge */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                <div
                  className="px-4 py-2 rounded-full backdrop-blur-xl font-medium"
                  style={{
                    backgroundColor: "rgba(0, 0, 0, 0.6)",
                    border: `1px solid ${jade}`,
                    color: jade,
                  }}
                >
                  {mockCar.year} • {mockCar.location}
                </div>
                <div
                  className="px-4 py-2 rounded-full backdrop-blur-xl font-bold text-lg"
                  style={{
                    backgroundColor: "rgba(0, 0, 0, 0.6)",
                    color: gold,
                  }}
                >
                  {mockCar.price}
                </div>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h2 className="text-4xl font-bold text-white mb-1">
                  {mockCar.make}{" "}
                  <span className="text-neutral-400">{mockCar.model}</span>
                </h2>

                <div className="flex items-center gap-3 text-sm text-neutral-300 mb-4">
                  <span className="flex items-center gap-1">
                    <Gauge className="w-4 h-4" />
                    {mockCar.mileage}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Fuel className="w-4 h-4" />
                    {mockCar.fuelType}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {mockCar.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-3 py-1 rounded-full text-xs backdrop-blur-xl"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        color: "white",
                      }}
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Image Dots */}
              <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className="w-1.5 h-1.5 rounded-full transition-all"
                    style={{
                      backgroundColor:
                        index === currentImageIndex
                          ? gold
                          : "rgba(255, 255, 255, 0.4)",
                      width: index === currentImageIndex ? "24px" : "6px",
                    }}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Floating Action Buttons */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-16 h-16 rounded-full shadow-2xl flex items-center justify-center"
            style={{
              backgroundColor: gold,
            }}
          >
            <X className="w-7 h-7 text-white" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowScheduler(true)}
            className="w-16 h-16 rounded-full shadow-2xl flex items-center justify-center border-2 border-neutral-700"
            style={{
              backgroundColor: "rgba(38, 38, 38, 0.9)",
            }}
          >
            <Calendar className="w-7 h-7 text-white" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-20 h-20 rounded-full shadow-2xl flex items-center justify-center"
            style={{
              backgroundColor: jade,
            }}
          >
            <Heart 
              className="w-9 h-9 text-white" 
              fill="white"
              style={{
                filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.9)) drop-shadow(0 0 16px rgba(0,168,107,0.8))'
              }}
            />
          </motion.button>
        </div>
      </div>
      <TestDriveScheduler
        isOpen={showScheduler}
        onClose={() => setShowScheduler(false)}
        car={mockCar}
      />
    </div>
  );
};

// Design 6: Carousel Card with Timeline
interface CarouselTimelineCardDesignProps {
  car?: typeof mockCar;
  onLike?: () => void;
  onPass?: () => void;
}

export const CarouselTimelineCardDesign = ({ 
  car = mockCar, 
  onLike, 
  onPass 
}: CarouselTimelineCardDesignProps) => {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [showScheduler, setShowScheduler] = React.useState(false);
  const images = car?.images || [car?.image] || mockCar.images;

  return (
    <div className="min-h-screen bg-neutral-950 p-4 md:p-6 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
          <Sparkles className="w-5 md:w-6 h-5 md:h-6" style={{ color: gold }} />
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            Featured Vehicle
          </h1>
        </div>

        <Card className="border-neutral-800 bg-neutral-900/50 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            {/* Image Gallery */}
            <div className="lg:col-span-2 border-r border-neutral-800">
              <div className="p-0">
                <div className="relative aspect-[16/10]">
                  <img
                    src={images[currentImageIndex]}
                    alt={`${car.make} ${car.model}`}
                    className="h-full w-full object-cover"
                  />

                  {/* Social Proof Tags */}
                  <div className="absolute top-4 left-4 z-20 flex gap-2">
                    {/* Likes Count */}
                    <div 
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md"
                      style={{
                        backgroundColor: 'rgba(0, 168, 107, 0.15)',
                        border: `1px solid ${jade}60`,
                      }}
                    >
                      <Heart className="w-3.5 h-3.5" fill={jade} color={jade} />
                      <span className="text-xs font-semibold text-white">
                        {Math.floor(Math.random() * 50) + 10}
                      </span>
                    </div>

                    {/* Test Drive Count */}
                    <div 
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md"
                      style={{
                        backgroundColor: 'rgba(255, 215, 0, 0.15)',
                        border: `1px solid ${gold}60`,
                      }}
                    >
                      <Calendar className="w-3.5 h-3.5" color={gold} />
                      <span className="text-xs font-semibold text-white">
                        {Math.floor(Math.random() * 15) + 3}
                      </span>
                    </div>

                    {/* Days Listed Badge */}
                    <div 
                      className="px-3 py-1.5 rounded-full backdrop-blur-md"
                      style={{
                        backgroundColor: 'rgba(0, 168, 107, 0.9)',
                        color: '#ffffff',
                      }}
                    >
                      <span className="text-xs font-bold">
                        {Math.floor(Math.random() * 30) + 1}d ago
                      </span>
                    </div>
                  </div>

                  {/* Pricing Score - Top Right */}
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

                  {/* Image Timeline */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="flex gap-1.5 md:gap-2">
                      {images.map((img, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className="flex-1 h-12 md:h-16 rounded-lg overflow-hidden border-2 transition-all"
                          style={{
                            borderColor:
                              index === currentImageIndex
                                ? jade
                                : "transparent",
                            opacity: index === currentImageIndex ? 1 : 0.5,
                          }}
                        >
                          <img
                            src={img}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Listing Description */}
                <div className="p-4 md:p-6 border-t border-neutral-800">
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4" style={{ color: jade }} />
                    About This Vehicle
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    This stunning {car.year} {car.make} {car.model} in {car.color} is a {car.condition.toLowerCase()} {car.bodyType.toLowerCase()} 
                    with {car.mileage} miles. Powered by a {car.fuelType.toLowerCase()} engine paired with {car.transmission.toLowerCase()} transmission, 
                    this vehicle offers an exceptional driving experience. Well-maintained and ready for its next owner. 
                    Don't miss this opportunity to own a premium vehicle at a competitive price.
                  </p>
                </div>
              </div>
            </div>

            {/* Details Panel */}
            <div className="lg:col-span-1 p-4 md:p-6">
              <div className="mb-3 md:mb-4">
                <div className="text-xs uppercase tracking-widest text-neutral-500 mb-2">
                  {car.year}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {car.make}
                </h2>
                <p className="text-lg md:text-xl text-neutral-400">
                  {car.model}
                </p>
              </div>

              <div
                className="text-3xl md:text-4xl font-bold mb-4 md:mb-6"
                style={{ color: gold }}
              >
                {car.price}
              </div>

              <div className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                <div className="flex items-center gap-2 md:gap-3 text-sm">
                  <div
                    className="w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `rgba(0, 168, 107, 0.2)` }}
                  >
                    <Gauge
                      className="w-3.5 h-3.5 md:w-4 md:h-4"
                      style={{ color: jade }}
                    />
                  </div>
                  <div>
                    <div className="text-neutral-500 text-xs">Mileage</div>
                    <div className="text-white font-medium">
                      {car.mileage}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:gap-3 text-sm">
                  <div
                    className="w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `rgba(0, 168, 107, 0.2)` }}
                  >
                    <MapPin
                      className="w-3.5 h-3.5 md:w-4 md:h-4"
                      style={{ color: jade }}
                    />
                  </div>
                  <div>
                    <div className="text-neutral-500 text-xs">Location</div>
                    <div className="text-white font-medium">
                      {car.location}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:gap-3 text-sm">
                  <div
                    className="w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `rgba(0, 168, 107, 0.2)` }}
                  >
                    <Fuel
                      className="w-3.5 h-3.5 md:w-4 md:h-4"
                      style={{ color: jade }}
                    />
                  </div>
                  <div>
                    <div className="text-neutral-500 text-xs">Fuel Type</div>
                    <div className="text-white font-medium">
                      {car.fuelType}
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Specs Section */}
              <div className="mb-4 md:mb-6 pb-4 md:pb-6 border-b border-neutral-800">
                <div className="text-xs uppercase tracking-widest text-neutral-500 mb-3">
                  Key Specs
                </div>
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  {car.specs.map((spec) => (
                    <div
                      key={spec}
                      className="px-2.5 md:px-3 py-1.5 md:py-2 rounded-lg text-xs md:text-sm"
                      style={{
                        backgroundColor: "rgba(0, 168, 107, 0.1)",
                        border: `1px solid rgba(0, 168, 107, 0.3)`,
                        color: jade,
                      }}
                    >
                      {spec}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Button
                  size="lg"
                  className="w-full h-11 md:h-12 rounded-full text-sm md:text-base bg-gradient-to-br from-emerald-400 via-emerald-500 to-green-600 shadow-[0_8px_32px_rgba(0,168,107,0.4)] hover:shadow-[0_12px_48px_rgba(0,168,107,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-emerald-300/50"
                  style={{
                    color: "white",
                  }}
                  onClick={onLike}
                >
                  <Heart
                    className="w-4 md:w-5 h-4 md:h-5 mr-2"
                    fill="white"
                    strokeWidth={0}
                  />
                  Save
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full h-11 md:h-12 rounded-full border-2 border-neutral-700 text-black text-sm md:text-base hover:scale-105 active:scale-95 transition-all duration-300"
                  onClick={() => setShowScheduler(true)}
                >
                  <Calendar className="w-4 md:w-5 h-4 md:h-5 mr-2" />
                  Test Drive
                </Button>
                <CarfaxButton 
                  vin={car.vin}
                  carfaxUrl={car.carfaxUrl}
                  compact={false}
                  className="h-11 md:h-12 rounded-full text-sm md:text-base hover:scale-105 active:scale-95 transition-all duration-300"
                />
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full h-11 md:h-12 rounded-full border-2 text-sm md:text-base hover:scale-105 active:scale-95 transition-all duration-300"
                  style={{
                    borderColor: gold,
                    color: gold,
                    backgroundColor: "transparent",
                  }}
                  onClick={onPass}
                >
                  <X className="w-4 md:w-5 h-4 md:h-5 mr-2" />
                  Pass
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
      <TestDriveScheduler
        isOpen={showScheduler}
        onClose={() => setShowScheduler(false)}
        car={car}
      />
    </div>
  );
};

export default MinimalistCardDesign;
