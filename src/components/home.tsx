import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import { Heart, X, Info, Sparkles, Home as HomeIcon, MessageCircle, SlidersHorizontal, User, Plus, ChevronDown, Moon, Sun, ChevronLeft, ChevronRight, BarChart3, MapPin, Car, Trash2, Edit, Scan, RefreshCw, DollarSign, Send, Compass, List, Gauge, Fuel, Calendar, Palette, Settings, Cog, Users, Package, Clock, Search, LayoutGrid, Image, GitCompare, Map, Tag, Camera, Upload, ShieldCheck, FileCheck, BadgeCheck, Zap, RotateCcw, Building2, UserPlus, Mail, MessageSquare, ChevronUp, Star, Share2, ArrowLeft } from "lucide-react";
import { useSwipeableCard } from "@/hooks/useSwipeableCard";
import { useIsMobile, useIsDesktop } from "@/hooks/useMediaQuery";
import TestDriveScheduler from "@/components/TestDriveScheduler";
import CarlyLogo from "@/components/CarlyLogo";
import ChatDetail from "@/components/chat-detail";
import { CarouselTimelineCardDesign } from "@/components/BrowseCardDesigns";
import SocialProof from "@/components/SocialProof";
import PricingScore from "@/components/PricingScore";
import CarfaxButton from "@/components/CarfaxButton";
import UpcomingFeatures from "@/components/UpcomingFeatures";
import DealerProfile from "@/components/DealerProfile";
import MapView from "@/components/MapView";
import VinDecoder from "@/components/VinDecoder";
import { jade, gold } from "@/data/mockData";
import { parseSearchQuery } from "@/lib/searchParser";
import { ListItem } from "@/components/home/ListItem";
import { CarCard } from "@/components/home/CarCard";
import { formatDistance } from "@/components/home/utils";

// Removed ListItem and formatDistance - now imported from separate files

const mockCars = [
  {
    id: 1,
    make: "Tesla",
    model: "Model 3 Performance",
    year: 2023,
    price: "$54,990",
    priceValue: 54990,
    mileage: "8,400 km",
    mileageValue: 8400,
    location: "Vancouver, BC",
    distance: "3.7 km",
    bodyType: "Sedan",
    fuelType: "Electric",
    transmission: "Automatic",
    drivetrain: "AWD",
    color: "Pearl White",
    condition: "Used",
    image:
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=900&q=80&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=900&q=80&auto=format&fit=crop",
    ],
    specs: ["Dual Motor AWD", "0-60 in 3.1s", "500 km range"],
    dealer: {
      name: "Vancouver Electric Autos",
      phone: "(604) 555-0182",
      email: "sales@vanelectricautos.com",
      allowsCalls: true,
    },
  },
  {
    id: 2,
    make: "BMW",
    model: "M4 Competition",
    year: 2022,
    price: "$76,500",
    priceValue: 76500,
    mileage: "20,000 km",
    mileageValue: 20000,
    location: "Toronto, ON",
    distance: "25.3 km",
    bodyType: "Coupe",
    fuelType: "Gas",
    transmission: "Automatic",
    drivetrain: "AWD",
    color: "Alpine White",
    condition: "Used",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&q=80&auto=format&fit=crop",
    ],
    specs: ["503 hp", "xDrive AWD", "Executive Package"],
    dealer: {
      name: "Toronto Performance Motors",
      phone: "(416) 555-0147",
      email: "hello@torontoperformance.com",
      allowsCalls: false,
    },
  },
  {
    id: 3,
    make: "Porsche",
    model: "911 Carrera S",
    year: 2021,
    price: "$119,900",
    priceValue: 119900,
    mileage: "14,600 km",
    mileageValue: 14600,
    location: "Montreal, QC",
    distance: "13.5 km",
    bodyType: "Coupe",
    fuelType: "Gas",
    transmission: "Automatic",
    drivetrain: "RWD",
    color: "Guards Red",
    condition: "Used",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=900&q=80&auto=format&fit=crop",
    specs: ["443 hp", "PDK", "Sport Chrono"],
    dealer: {
      name: "Montreal Prestige Autos",
      phone: "(514) 555-0199",
      email: "contact@montrealprestige.com",
      allowsCalls: true,
    },
  },
  {
    id: 4,
    make: "Mercedes-Benz",
    model: "AMG GT 63 S",
    year: 2023,
    price: "$159,900",
    priceValue: 159900,
    mileage: "6,100 km",
    mileageValue: 6100,
    location: "Calgary, AB",
    distance: "19.5 km",
    bodyType: "Sedan",
    fuelType: "Gas",
    transmission: "Automatic",
    drivetrain: "AWD",
    color: "Obsidian Black",
    condition: "Used",
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900&q=80&auto=format&fit=crop",
    specs: ["630 hp", "4MATIC+", "AMG Performance"],
    dealer: {
      name: "Calgary Luxury Motors",
      phone: "(403) 555-0234",
      email: "sales@calgaryluxury.com",
      allowsCalls: true,
    },
  },
  {
    id: 5,
    make: "Audi",
    model: "RS6 Avant",
    year: 2022,
    price: "$118,500",
    priceValue: 118500,
    mileage: "13,800 km",
    mileageValue: 13800,
    location: "Ottawa, ON",
    distance: "9.5 km",
    bodyType: "Wagon",
    fuelType: "Gas",
    transmission: "Automatic",
    drivetrain: "AWD",
    color: "Nardo Gray",
    condition: "Used",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&q=80&auto=format&fit=crop",
    specs: ["591 hp", "Quattro AWD", "Dynamic Package"],
    dealer: {
      name: "Capital Autos",
      phone: "(613) 555-0156",
      email: "info@capitalautos.com",
      allowsCalls: false,
    },
  },
  {
    id: 6,
    make: "Lamborghini",
    model: "Huracán EVO",
    year: 2021,
    price: "$249,900",
    priceValue: 249900,
    mileage: "6,800 km",
    mileageValue: 6800,
    location: "Edmonton, AB",
    distance: "35.9 km",
    bodyType: "Coupe",
    fuelType: "Gas",
    transmission: "Automatic",
    drivetrain: "AWD",
    color: "Verde Mantis",
    condition: "Used",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&q=80&auto=format&fit=crop",
    specs: ["631 hp", "AWD", "Carbon Ceramic Brakes"],
    dealer: {
      name: "Edmonton Exotic Motors",
      phone: "(780) 555-0188",
      email: "sales@edmontonexotic.com",
      allowsCalls: true,
    },
  },
  {
    id: 7,
    make: "Ford",
    model: "Mustang Mach-E GT",
    year: 2023,
    price: "$64,900",
    mileage: "10,500 km",
    location: "Victoria, BC",
    distance: "11.6 km",
    image:
      "https://images.unsplash.com/photo-1612825173281-9a193378527e?w=900&q=80&auto=format&fit=crop",
    specs: ["480 hp", "AWD", "270 mi range"],
    dealer: {
      name: "Island Electric",
      phone: "(250) 555-0173",
      email: "contact@islandelectric.com",
      allowsCalls: true,
    },
  },
  {
    id: 8,
    make: "Chevrolet",
    model: "Corvette C8 Z06",
    year: 2023,
    price: "$129,900",
    mileage: "2,900 km",
    location: "Winnipeg, MB",
    distance: "29.9 km",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&q=80&auto=format&fit=crop",
    specs: ["670 hp", "Mid-Engine", "Z07 Package"],
    dealer: {
      name: "Prairie Performance",
      phone: "(204) 555-0192",
      email: "sales@prairieperformance.com",
      allowsCalls: false,
    },
  },
  {
    id: 9,
    make: "Lexus",
    model: "LC 500 Convertible",
    year: 2022,
    price: "$98,500",
    mileage: "11,700 km",
    location: "Halifax, NS",
    distance: "6.1 km",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80&auto=format&fit=crop",
    specs: ["471 hp", "V8", "Mark Levinson Audio"],
    dealer: {
      name: "Atlantic Luxury Autos",
      phone: "(902) 555-0167",
      email: "info@atlanticluxury.com",
      allowsCalls: true,
    },
  },
  {
    id: 10,
    make: "McLaren",
    model: "720S Spider",
    year: 2021,
    price: "$319,900",
    mileage: "5,000 km",
    location: "Kelowna, BC",
    distance: "18.5 km",
    image:
      "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=900&q=80&auto=format&fit=crop",
    specs: ["710 hp", "RWD", "Carbon Fiber Body"],
    dealer: {
      name: "Okanagan Supercars",
      phone: "(250) 555-0201",
      email: "sales@okanagansupercars.com",
      allowsCalls: true,
    },
  },
  {
    id: 11,
    make: "Rivian",
    model: "R1T Adventure",
    year: 2023,
    price: "$79,900",
    mileage: "7,900 km",
    location: "Saskatoon, SK",
    distance: "15.6 km",
    image:
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=900&q=80&auto=format&fit=crop",
    specs: ["835 hp", "Quad Motor", "314 mi range"],
    dealer: {
      name: "Prairie EV",
      phone: "(306) 555-0145",
      email: "hello@prairieev.com",
    },
  },
  {
    id: 12,
    make: "Jaguar",
    model: "F-Type R",
    year: 2022,
    price: "$104,900",
    mileage: "10,800 km",
    location: "Quebec City, QC",
    distance: "10.1 km",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80&auto=format&fit=crop",
    specs: ["575 hp", "AWD", "Supercharged V8"],
    dealer: {
      name: "Quebec Prestige",
      phone: "(418) 555-0189",
      email: "sales@quebecprestige.com",
    },
  },
  {
    id: 13,
    make: "Maserati",
    model: "MC20",
    year: 2023,
    price: "$229,900",
    mileage: "3,900 km",
    location: "Mississauga, ON",
    distance: "22.9 km",
    image:
      "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=900&q=80&auto=format&fit=crop",
    specs: ["621 hp", "Mid-Engine", "Carbon Fiber Monocoque"],
    dealer: {
      name: "GTA Exotics",
      phone: "(905) 555-0176",
      email: "contact@gtaexotics.com",
    },
  },
  {
    id: 14,
    make: "Audi",
    model: "RS e-tron GT",
    year: 2024,
    price: "$142,400",
    priceValue: 142400,
    mileage: "3,400 km",
    mileageValue: 3400,
    location: "Vancouver, BC",
    distance: "8.2 km",
    bodyType: "Sedan",
    fuelType: "Electric",
    transmission: "Automatic",
    drivetrain: "AWD",
    color: "Daytona Gray",
    condition: "Used",
    image:
      "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=900&q=80&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=900&q=80&auto=format&fit=crop",
    ],
    specs: ["637 hp", "0-60 in 3.1s", "238 mi range"],
    isCertified: true,
    dealer: {
      name: "Audi Vancouver",
      phone: "(604) 555-0567",
      email: "van@audi.com",
      allowsCalls: true,
    },
  },
  {
    id: 15,
    make: "Lexus",
    model: "LC 500 Convertible",
    year: 2023,
    price: "$102,500",
    priceValue: 102500,
    mileage: "10,300 km",
    mileageValue: 10300,
    location: "Toronto, ON",
    distance: "12.6 km",
    bodyType: "Convertible",
    fuelType: "Gas",
    transmission: "Automatic",
    drivetrain: "RWD",
    color: "Structural Blue",
    condition: "Used",
    image:
      "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=900&q=80&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&q=80&auto=format&fit=crop",
    ],
    specs: ["471 hp", "0-60 in 4.4s", "V8 Engine"],
    isCertified: true,
    dealer: {
      name: "Lexus Toronto",
      phone: "(416) 555-0891",
      email: "toronto@lexus.com",
      allowsCalls: true,
    },
  },
  {
    id: 16,
    make: "Mercedes-Benz",
    model: "AMG GT 63 S",
    year: 2023,
    price: "$159,900",
    priceValue: 159900,
    mileage: "9,300 km",
    mileageValue: 9300,
    location: "Montreal, QC",
    distance: "5.1 km",
    bodyType: "Coupe",
    fuelType: "Gas",
    transmission: "Automatic",
    drivetrain: "AWD",
    color: "Designo Selenite Grey",
    condition: "Used",
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900&q=80&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617531653520-bd466c5d2e7d?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=900&q=80&auto=format&fit=crop",
    ],
    specs: ["630 hp", "0-60 in 3.1s", "4MATIC+"],
    isCertified: true,
    dealer: {
      name: "Mercedes-Benz Montreal",
      phone: "(514) 555-0234",
      email: "montreal@mercedes-benz.com",
      allowsCalls: true,
    },
  },
];

// Removed CarCard and CarCardProps - now imported from @/components/home/CarCard

// Car Comparison Dialog Component
interface ComparisonDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  car1: any;
  car2: any;
}

const ComparisonDialog: React.FC<ComparisonDialogProps> = ({
  open,
  onOpenChange,
  car1,
  car2,
}) => {
  const parsePrice = (price: string) => {
    return parseInt(price.replace(/[^0-9]/g, ''));
  };

  const ComparisonRow = ({ label, value1, value2, highlight = false }: { label: string; value1: string; value2: string; highlight?: boolean }) => {
    const isDifferent = value1 !== value2;
    return (
      <div className={`grid grid-cols-3 gap-4 py-3 border-b border-neutral-800 ${highlight ? 'bg-neutral-900/50' : ''}`}>
        <div className="text-sm font-medium text-neutral-400">{label}</div>
        <div className={`text-sm ${isDifferent ? 'font-semibold text-neutral-100' : 'text-neutral-300'}`}>
          {value1}
        </div>
        <div className={`text-sm ${isDifferent ? 'font-semibold text-neutral-100' : 'text-neutral-300'}`}>
          {value2}
        </div>
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-neutral-950 border-neutral-800">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-neutral-100 flex items-center gap-2">
            <GitCompare className="w-6 h-6" style={{ color: jade }} />
            Compare Cars
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Car Images and Names */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="aspect-video rounded-lg overflow-hidden">
                <img src={car1.image} alt={`${car1.make} ${car1.model}`} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-100">
                  {car1.year} {car1.make} {car1.model}
                </h3>
                <p className="text-2xl font-bold" style={{ color: gold }}>{car1.price}</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="aspect-video rounded-lg overflow-hidden">
                <img src={car2.image} alt={`${car2.make} ${car2.model}`} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-100">
                  {car2.year} {car2.make} {car2.model}
                </h3>
                <p className="text-2xl font-bold" style={{ color: gold }}>{car2.price}</p>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="bg-neutral-900/30 rounded-lg p-4">
            <div className="grid grid-cols-3 gap-4 pb-3 border-b-2 border-neutral-700 mb-2">
              <div className="text-sm font-bold text-neutral-300">Specification</div>
              <div className="text-sm font-bold text-neutral-300">{car1.make} {car1.model}</div>
              <div className="text-sm font-bold text-neutral-300">{car2.make} {car2.model}</div>
            </div>

            <ComparisonRow 
              label="Price" 
              value1={car1.price} 
              value2={car2.price}
              highlight={parsePrice(car1.price) !== parsePrice(car2.price)}
            />
            <ComparisonRow 
              label="Year" 
              value1={car1.year.toString()} 
              value2={car2.year.toString()}
            />
            <ComparisonRow 
              label="Mileage" 
              value1={formatDistance(car1.mileage)} 
              value2={formatDistance(car2.mileage)}
            />
            <ComparisonRow 
              label="Body Type" 
              value1={car1.bodyType || 'N/A'} 
              value2={car2.bodyType || 'N/A'}
            />
            <ComparisonRow 
              label="Fuel Type" 
              value1={car1.fuelType || 'N/A'} 
              value2={car2.fuelType || 'N/A'}
            />
            <ComparisonRow 
              label="Transmission" 
              value1={car1.transmission || 'N/A'} 
              value2={car2.transmission || 'N/A'}
            />
            <ComparisonRow 
              label="Location" 
              value1={car1.location || 'N/A'} 
              value2={car2.location || 'N/A'}
            />
            <ComparisonRow 
              label="Distance" 
              value1={car1.distance || 'N/A'} 
              value2={car2.distance || 'N/A'}
            />
          </div>

          {/* Specs Comparison */}
          {(car1.specs || car2.specs) && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-semibold text-neutral-300 mb-2">Key Features</h4>
                <div className="space-y-1">
                  {car1.specs?.map((spec: string, idx: number) => (
                    <div key={idx} className="text-sm text-neutral-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: jade }} />
                      {spec}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-neutral-300 mb-2">Key Features</h4>
                <div className="space-y-1">
                  {car2.specs?.map((spec: string, idx: number) => (
                    <div key={idx} className="text-sm text-neutral-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: jade }} />
                      {spec}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};



function Home() {
  const isMobile = useIsMobile();
  const isDesktop = useIsDesktop();
  
  const [activeTab, setActiveTab] = React.useState<"explore" | "matches" | "chats" | "profile" | "map" | "forum">("explore");
  const [isDiscoverMode, setIsDiscoverMode] = React.useState(false);
  const [view, setView] = React.useState<"list" | "cards" | "carousel" | "splitscreen">("list");
  const [profileView, setProfileView] = React.useState<"main" | "signin" | "signup" | "features" | "dealer-login" | "dealer-portal">("main");
  const [dealerEmail, setDealerEmail] = React.useState("");
  const [dealerPassword, setDealerPassword] = React.useState("");
  const [availableCars, setAvailableCars] = React.useState(mockCars);
  const [dealerLoginError, setDealerLoginError] = React.useState("");
  const [showAddSalesperson, setShowAddSalesperson] = React.useState(false);
  const [salespersonEmail, setSalespersonEmail] = React.useState("");
  const [emailSent, setEmailSent] = React.useState(false);
  const [chats, setChats] = React.useState<Array<{ carId: number; messages: Array<{ text: string; sender: "user" | "dealer"; timestamp: Date }> }>>([]);
  const [showFilters, setShowFilters] = React.useState(false);
  const [expandedCar, setExpandedCar] = React.useState<typeof mockCars[number] | null>(null);
  const [expandedCarImageIndex, setExpandedCarImageIndex] = React.useState(0);
  const [selectedChatCarId, setSelectedChatCarId] = React.useState<number | null>(null);
  const [touchStart, setTouchStart] = React.useState<number | null>(null);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [isSearchExpanded, setIsSearchExpanded] = React.useState(false);
  const [touchEnd, setTouchEnd] = React.useState<number | null>(null);
  const [isDarkMode, setIsDarkMode] = React.useState(true);
  const [showStats, setShowStats] = React.useState(false);
  const [showScheduler, setShowScheduler] = React.useState(false);
  const [showPreferences, setShowPreferences] = React.useState(false);
  const [showLikes, setShowLikes] = React.useState(true);
  const [showAppointments, setShowAppointments] = React.useState(true);
  const [showAnalytics, setShowAnalytics] = React.useState(true);
  const [showCertifiedOnly, setShowCertifiedOnly] = React.useState(false);
  const [showSwipeUpModal, setShowSwipeUpModal] = React.useState(false);
  const [swipeUpCar, setSwipeUpCar] = React.useState<typeof mockCars[number] | null>(null);
  const [showNewListDialog, setShowNewListDialog] = React.useState(false);
  const [newListName, setNewListName] = React.useState("");
  const [compareDialogOpen, setCompareDialogOpen] = React.useState(false);
  const [compareCars, setCompareCars] = React.useState<[any, any] | null>(null);
  const [selectedForCompare, setSelectedForCompare] = React.useState<typeof mockCars[number] | null>(null);
  const [dealerProfileOpen, setDealerProfileOpen] = React.useState(false);
  const [selectedDealer, setSelectedDealer] = React.useState<any>(null);
  const [showDealerInventoryManagement, setShowDealerInventoryManagement] = React.useState(false);
  const [forumFilter, setForumFilter] = React.useState<"all" | "suggestion" | "issue">("all");
  const [newPostType, setNewPostType] = React.useState<"suggestion" | "issue">("suggestion");
  const [newPostTitle, setNewPostTitle] = React.useState("");
  const [newPostText, setNewPostText] = React.useState("");
  const [showNewPostForm, setShowNewPostForm] = React.useState(false);
  const [forumPosts, setForumPosts] = React.useState<Array<{
    id: number;
    type: "suggestion" | "issue";
    title: string;
    description: string;
    author: string;
    upvotes: number;
    hasUpvoted: boolean;
    timestamp: Date;
    comments: number;
  }>>([
    {
      id: 1,
      type: "suggestion",
      title: "Add dark mode scheduling",
      description: "Would love to have automatic dark mode based on time of day",
      author: "CarEnthusiast",
      upvotes: 24,
      hasUpvoted: false,
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      comments: 5
    },
    {
      id: 2,
      type: "issue",
      title: "Swipe animation lag on older devices",
      description: "The card swipe animation stutters on my iPhone 11",
      author: "TechUser",
      upvotes: 18,
      hasUpvoted: false,
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      comments: 3
    },
    {
      id: 3,
      type: "suggestion",
      title: "Add comparison feature",
      description: "Allow users to compare multiple liked cars side by side",
      author: "SmartBuyer",
      upvotes: 42,
      hasUpvoted: false,
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      comments: 12
    }
  ]);
  const [dealerInventory, setDealerInventory] = React.useState<Array<{
    id: number;
    make: string;
    model: string;
    year: number;
    price: string;
    mileage: string;
    image: string;
    description?: string;
    vin?: string;
    [key: string]: any;
  }>>([]);
  
  // Lists feature
  const [carLists, setCarLists] = React.useState<{
    id: string;
    name: string;
    filters: any;
    carIds: number[];
    createdAt: Date;
  }[]>([]);
  const [showListsView, setShowListsView] = React.useState(false);
  const [selectedListId, setSelectedListId] = React.useState<string | null>(null);
  const [currentFiltersSnapshot, setCurrentFiltersSnapshot] = React.useState<any>(null);
  
  // Filter states
  const [filters, setFilters] = React.useState({
    location: 'All Locations',
    priceMin: 0,
    priceMax: 300000,
    yearMin: 2015,
    yearMax: 2024,
    mileageMax: 100000,
    bodyTypes: [] as string[],
    fuelTypes: [] as string[],
    transmissions: [] as string[],
    drivetrains: [] as string[],
    colors: [] as string[],
    conditions: [] as string[],
    makes: [] as string[],
    models: [] as string[],
    trims: [] as string[],
    sellers: [] as string[],
    engines: [] as string[],
    seatsMin: 0,
    doorsMin: 0,
    equipment: [] as string[],
    onlineSince: '',
    keyword: '',
    certified: false,
  });

  // Filter cars based on filter criteria
  const filteredCars = React.useMemo(() => {
    return availableCars.filter(car => {
      // Certified filter
      if (filters.certified && !car.isCertified) return false;
      
      // Price filter
      if (car.priceValue < filters.priceMin || car.priceValue > filters.priceMax) return false;
      
      // Year filter
      if (car.year < filters.yearMin || car.year > filters.yearMax) return false;
      
      // Mileage filter
      if (car.mileageValue > filters.mileageMax) return false;
      
      // Body type filter
      if (filters.bodyTypes.length > 0 && !filters.bodyTypes.includes(car.bodyType)) return false;
      
      // Fuel type filter
      if (filters.fuelTypes.length > 0 && !filters.fuelTypes.includes(car.fuelType)) return false;
      
      // Transmission filter
      if (filters.transmissions.length > 0 && !filters.transmissions.includes(car.transmission)) return false;
      
      // Drivetrain filter
      if (filters.drivetrains.length > 0 && !filters.drivetrains.includes(car.drivetrain)) return false;
      
      // Color filter (check if car color contains any of the selected colors)
      if (filters.colors.length > 0) {
        const hasMatchingColor = filters.colors.some(filterColor => 
          car.color.toLowerCase().includes(filterColor.toLowerCase())
        );
        if (!hasMatchingColor) return false;
      }
      
      // Condition filter
      if (filters.conditions.length > 0 && !filters.conditions.includes(car.condition)) return false;
      
      // Make filter
      if (filters.makes.length > 0 && !filters.makes.includes(car.make)) return false;
      
      return true;
    });
  }, [filters, availableCars]);

  const { currentItem: currentCar, liked: likedCars, hasMore, like, pass, reset, index } =
    useSwipeableCard({ items: filteredCars });
  const [totalSwipes, setTotalSwipes] = React.useState(0);
  
  // Get remaining cars that haven't been swiped yet
  const remainingCars = React.useMemo(() => {
    return filteredCars.slice(index);
  }, [filteredCars, index]);
  const [showLocationPicker, setShowLocationPicker] = React.useState(false);
  const [selectedLocation, setSelectedLocation] = React.useState("All Locations");
  const [showChatPopup, setShowChatPopup] = React.useState(false);
  const [chatMessage, setChatMessage] = React.useState("");
  const [postalCode, setPostalCode] = React.useState("");
  const [maxDistance, setMaxDistance] = React.useState(50);
  const [showHomeLocationPicker, setShowHomeLocationPicker] = React.useState(false);
  const [homePostalCode, setHomePostalCode] = React.useState("");
  const [myCarInventory, setMyCarInventory] = React.useState<Array<{
    id: number;
    make: string;
    model: string;
    year: number;
    price: string;
    mileage: string;
    image: string;
    description?: string;
    tradeInValue?: string;
    privateSaleValue?: string;
    lastAppraised?: string;
    verificationStatus?: "none" | "pending" | "verified";
    isCertified?: boolean;
  }>>([]);
  const [showAddCarDialog, setShowAddCarDialog] = React.useState(false);
  const [addCarMethod, setAddCarMethod] = React.useState<"vin" | "manual" | null>(null);
  const [vinNumber, setVinNumber] = React.useState("");
  const [manualCarData, setManualCarData] = React.useState({
    make: "",
    model: "",
    trim: "",
    year: "",
    price: "",
    mileage: "",
    description: ""
  });
  const [showListCarDialog, setShowListCarDialog] = React.useState(false);
  const [listingCarId, setListingCarId] = React.useState<number | null>(null);
  const [listingData, setListingData] = React.useState({
    photos: [] as string[],
    description: "",
    askingPrice: "",
    contactPhone: "",
    contactEmail: "",
    location: "",
    condition: "Excellent",
    features: [] as string[],
    isCertified: false,
    hasCarfax: false,
    hasInspection: false,
    carfaxUrl: "",
    inspectionProvince: "",
    inspectionDate: "",
    inspectionDocument: null as File | null,
    inspectionDocumentName: "",
    verificationStatus: "none" as "none" | "pending" | "verified"
  });
  const [discoverStep, setDiscoverStep] = React.useState(0);
  const [discoverAnswers, setDiscoverAnswers] = React.useState({
    usage: "",
    passengers: "",
    budget: "",
    features: [] as string[],
    style: ""
  });
  const [discoverSwipeMode, setDiscoverSwipeMode] = React.useState(false);
  const [discoverMakeModelStack, setDiscoverMakeModelStack] = React.useState<Array<{make: string, model: string}>>([]);
  const [discoverLikedMakeModels, setDiscoverLikedMakeModels] = React.useState<Array<{make: string, model: string}>>([]);
  const [discoverCurrentIndex, setDiscoverCurrentIndex] = React.useState(0);
  const [discoverSwipeProgress, setDiscoverSwipeProgress] = React.useState(0);
  const [showDiscoverTop3, setShowDiscoverTop3] = React.useState(false);

  const carMakesAndModels: Record<string, string[]> = {
    "Acura": ["ILX", "TLX", "RLX", "MDX", "RDX", "NSX"],
    "Audi": ["A3", "A4", "A5", "A6", "A7", "A8", "Q3", "Q5", "Q7", "Q8", "e-tron", "R8", "TT", "RS3", "RS5", "RS7"],
    "BMW": ["2 Series", "3 Series", "4 Series", "5 Series", "7 Series", "8 Series", "X1", "X3", "X5", "X7", "Z4", "i4", "iX", "M3", "M4", "M5"],
    "Buick": ["Encore", "Envision", "Enclave"],
    "Cadillac": ["CT4", "CT5", "XT4", "XT5", "XT6", "Escalade", "Lyriq"],
    "Chevrolet": ["Spark", "Malibu", "Camaro", "Corvette", "Trax", "Equinox", "Traverse", "Tahoe", "Suburban", "Silverado", "Colorado", "Blazer", "Bolt"],
    "Chrysler": ["300", "Pacifica"],
    "Dodge": ["Charger", "Challenger", "Durango", "Hornet"],
    "Ford": ["Fiesta", "Focus", "Fusion", "Mustang", "EcoSport", "Escape", "Edge", "Explorer", "Expedition", "F-150", "Ranger", "Bronco", "Maverick", "Mustang Mach-E"],
    "Genesis": ["G70", "G80", "G90", "GV60", "GV70", "GV80"],
    "GMC": ["Terrain", "Acadia", "Yukon", "Sierra", "Canyon"],
    "Honda": ["Civic", "Accord", "Insight", "CR-V", "HR-V", "Pilot", "Passport", "Ridgeline"],
    "Hyundai": ["Accent", "Elantra", "Sonata", "Veloster", "Venue", "Kona", "Tucson", "Santa Fe", "Palisade", "Ioniq 5", "Ioniq 6"],
    "Infiniti": ["Q50", "Q60", "QX50", "QX55", "QX60", "QX80"],
    "Jaguar": ["XE", "XF", "F-Type", "E-Pace", "F-Pace", "I-Pace"],
    "Jeep": ["Renegade", "Compass", "Cherokee", "Grand Cherokee", "Wrangler", "Gladiator", "Wagoneer", "Grand Wagoneer"],
    "Kia": ["Rio", "Forte", "K5", "Stinger", "Soul", "Seltos", "Sportage", "Sorento", "Telluride", "EV6", "Niro"],
    "Land Rover": ["Defender", "Discovery", "Discovery Sport", "Range Rover", "Range Rover Sport", "Range Rover Velar", "Range Rover Evoque"],
    "Lexus": ["IS", "ES", "LS", "RC", "LC", "UX", "NX", "RX", "GX", "LX", "RZ"],
    "Lincoln": ["Corsair", "Nautilus", "Aviator", "Navigator"],
    "Mazda": ["Mazda3", "Mazda6", "MX-5 Miata", "CX-30", "CX-5", "CX-50", "CX-9", "CX-90"],
    "Mercedes-Benz": ["A-Class", "C-Class", "E-Class", "S-Class", "CLA", "CLS", "GLA", "GLB", "GLC", "GLE", "GLS", "G-Class", "EQS", "EQE", "AMG GT"],
    "Mini": ["Cooper", "Countryman", "Clubman"],
    "Mitsubishi": ["Mirage", "Eclipse Cross", "Outlander", "Outlander Sport"],
    "Nissan": ["Versa", "Sentra", "Altima", "Maxima", "GT-R", "Z", "Kicks", "Rogue", "Murano", "Pathfinder", "Armada", "Frontier", "Titan", "Ariya", "Leaf"],
    "Polestar": ["Polestar 2", "Polestar 3"],
    "Porsche": ["718 Cayman", "718 Boxster", "911", "Panamera", "Taycan", "Macan", "Cayenne"],
    "Ram": ["1500", "2500", "3500", "ProMaster"],
    "Rivian": ["R1T", "R1S"],
    "Subaru": ["Impreza", "Legacy", "WRX", "BRZ", "Crosstrek", "Forester", "Outback", "Ascent", "Solterra"],
    "Tesla": ["Model 3", "Model S", "Model X", "Model Y"],
    "Toyota": ["Corolla", "Camry", "Avalon", "Prius", "GR86", "Supra", "C-HR", "RAV4", "Highlander", "4Runner", "Sequoia", "Land Cruiser", "Tacoma", "Tundra", "Sienna", "bZ4X"],
    "Volkswagen": ["Jetta", "Passat", "Arteon", "Golf", "GTI", "Taos", "Tiguan", "Atlas", "ID.4"],
    "Volvo": ["S60", "S90", "V60", "V90", "XC40", "XC60", "XC90", "C40", "EX90"]
  };

  const availableModels = manualCarData.make ? carMakesAndModels[manualCarData.make] || [] : [];

  const modelTrims: Record<string, Record<string, string[]>> = {
    "Tesla": {
      "Model 3": ["Standard Range Plus", "Long Range", "Performance"],
      "Model S": ["Long Range", "Plaid"],
      "Model X": ["Long Range", "Plaid"],
      "Model Y": ["Long Range", "Performance"]
    },
    "BMW": {
      "3 Series": ["330i", "330i xDrive", "M340i", "M340i xDrive"],
      "M3": ["Competition", "Competition xDrive"],
      "M4": ["Competition", "Competition xDrive", "Competition Convertible"],
      "5 Series": ["530i", "540i", "M550i xDrive"],
      "X3": ["sDrive30i", "xDrive30i", "M40i"],
      "X5": ["sDrive40i", "xDrive40i", "M50i", "xDrive50e"]
    },
    "Porsche": {
      "911": ["Carrera", "Carrera S", "Carrera 4S", "Turbo", "Turbo S", "GT3", "GT3 RS"],
      "Cayenne": ["Base", "S", "GTS", "Turbo", "Turbo S E-Hybrid"],
      "Macan": ["Base", "S", "GTS", "Turbo"],
      "Taycan": ["Base", "4S", "Turbo", "Turbo S"]
    },
    "Mercedes-Benz": {
      "C-Class": ["C 300", "C 300 4MATIC", "AMG C 43", "AMG C 63 S"],
      "E-Class": ["E 350", "E 450 4MATIC", "AMG E 53", "AMG E 63 S"],
      "S-Class": ["S 500", "S 580", "AMG S 63"],
      "GLE": ["GLE 350", "GLE 450", "AMG GLE 53", "AMG GLE 63 S"]
    },
    "Audi": {
      "A4": ["Premium", "Premium Plus", "Prestige"],
      "A6": ["Premium", "Premium Plus", "Prestige"],
      "Q5": ["Premium", "Premium Plus", "Prestige"],
      "Q7": ["Premium", "Premium Plus", "Prestige"],
      "RS3": ["Base"],
      "RS5": ["Sportback"]
    },
    "Ford": {
      "Mustang": ["EcoBoost", "EcoBoost Premium", "GT", "GT Premium", "Mach 1", "Shelby GT500"],
      "F-150": ["XL", "XLT", "Lariat", "King Ranch", "Platinum", "Limited", "Raptor"],
      "Explorer": ["Base", "XLT", "Limited", "ST", "Platinum"],
      "Bronco": ["Base", "Big Bend", "Black Diamond", "Outer Banks", "Wildtrak", "Badlands"]
    },
    "Chevrolet": {
      "Corvette": ["Stingray", "Z06", "Z51"],
      "Camaro": ["1LS", "2LT", "3LT", "SS", "ZL1"],
      "Silverado": ["WT", "Custom", "LT", "RST", "LTZ", "High Country"],
      "Tahoe": ["LS", "LT", "RST", "Z71", "Premier", "High Country"]
    },
    "Toyota": {
      "Camry": ["LE", "SE", "XLE", "XSE", "TRD"],
      "RAV4": ["LE", "XLE", "XLE Premium", "Adventure", "TRD Off-Road", "Limited"],
      "Highlander": ["L", "LE", "XLE", "Limited", "Platinum"],
      "Tacoma": ["SR", "SR5", "TRD Sport", "TRD Off-Road", "Limited", "TRD Pro"]
    },
    "Honda": {
      "Civic": ["LX", "Sport", "EX", "Touring", "Type R"],
      "Accord": ["LX", "Sport", "EX-L", "Touring"],
      "CR-V": ["LX", "EX", "EX-L", "Touring"],
      "Pilot": ["LX", "EX", "EX-L", "Touring", "Elite"]
    },
    "Lexus": {
      "IS": ["IS 300", "IS 350", "IS 500"],
      "ES": ["ES 250", "ES 350"],
      "RX": ["RX 350", "RX 450h", "RX 500h"],
      "GX": ["GX 460"]
    },
    "Jeep": {
      "Wrangler": ["Sport", "Sport S", "Willys", "Sahara", "Rubicon", "Rubicon 392"],
      "Grand Cherokee": ["Laredo", "Altitude", "Limited", "Trailhawk", "Overland", "Summit"],
      "Gladiator": ["Sport", "Sport S", "Overland", "Rubicon", "Mojave"]
    }
  };

  const availableTrims = manualCarData.make && manualCarData.model 
    ? modelTrims[manualCarData.make]?.[manualCarData.model] || [] 
    : [];

  const generateDiscoverStack = () => {
    const allMakeModels: Array<{make: string, model: string, score: number}> = [];
    
    // AI-powered scoring based on user preferences
    Object.keys(carMakesAndModels).forEach(make => {
      carMakesAndModels[make].forEach(model => {
        let score = 0;
        
        // Score based on usage
        if (discoverAnswers.usage === "Daily commute") {
          if (["Civic", "Corolla", "Camry", "Accord", "Mazda3", "Jetta", "Elantra", "Sentra"].includes(model)) score += 3;
        } else if (discoverAnswers.usage === "Family trips") {
          if (["CR-V", "RAV4", "Highlander", "Pilot", "Explorer", "Traverse", "Pathfinder", "Telluride"].includes(model)) score += 3;
        } else if (discoverAnswers.usage === "Weekend adventures") {
          if (["Wrangler", "4Runner", "Bronco", "Outback", "Cherokee", "Tacoma", "Ranger"].includes(model)) score += 3;
        } else if (discoverAnswers.usage === "Business/Professional") {
          if (["A4", "3 Series", "C-Class", "ES", "Accord", "Camry", "Model 3"].includes(model)) score += 3;
        } else if (discoverAnswers.usage === "Just for fun") {
          if (["Mustang", "Camaro", "Challenger", "Miata", "86", "Supra", "Corvette"].includes(model)) score += 3;
        }
        
        // Score based on passengers
        if (discoverAnswers.passengers === "Just me") {
          if (["Civic", "Corolla", "Miata", "86", "Mustang", "Camaro"].includes(model)) score += 2;
        } else if (discoverAnswers.passengers === "2-3 people") {
          if (["Accord", "Camry", "Mazda3", "Jetta", "Civic", "Corolla"].includes(model)) score += 2;
        } else if (discoverAnswers.passengers === "4-5 people") {
          if (["CR-V", "RAV4", "Pilot", "Highlander", "Explorer", "Traverse"].includes(model)) score += 2;
        } else if (discoverAnswers.passengers === "6+ people (need 3 rows)") {
          if (["Pilot", "Highlander", "Explorer", "Traverse", "Pathfinder", "Telluride", "Palisade"].includes(model)) score += 2;
        }
        
        // Score based on budget
        if (discoverAnswers.budget === "Under $15k") {
          if (["Civic", "Corolla", "Sentra", "Elantra", "Forte", "Jetta"].includes(model)) score += 2;
        } else if (discoverAnswers.budget === "$15k - $25k") {
          if (["Accord", "Camry", "Mazda3", "CR-V", "RAV4", "Outback"].includes(model)) score += 2;
        } else if (discoverAnswers.budget === "$25k - $40k") {
          if (["Pilot", "Highlander", "Explorer", "4Runner", "Wrangler", "Mustang"].includes(model)) score += 2;
        } else if (discoverAnswers.budget === "$40k - $60k") {
          if (["A4", "3 Series", "C-Class", "Q5", "X3", "GLE"].includes(model)) score += 2;
        } else if (discoverAnswers.budget === "$60k+") {
          if (["Model S", "Model X", "5 Series", "E-Class", "LS", "S-Class"].includes(model)) score += 2;
        }
        
        // Score based on features
        if (discoverAnswers.features.includes("Fuel efficiency")) {
          if (["Civic", "Corolla", "Camry", "Accord", "Prius", "Model 3", "Mazda3"].includes(model)) score += 1;
        }
        if (discoverAnswers.features.includes("Safety features")) {
          if (["Outback", "CR-V", "RAV4", "Pilot", "Highlander", "Model 3", "Model Y"].includes(model)) score += 1;
        }
        if (discoverAnswers.features.includes("Technology/Infotainment")) {
          if (["Model 3", "Model Y", "A4", "3 Series", "C-Class", "Accord", "Camry"].includes(model)) score += 1;
        }
        if (discoverAnswers.features.includes("Cargo space")) {
          if (["CR-V", "RAV4", "Pilot", "Highlander", "Explorer", "Outback", "Traverse"].includes(model)) score += 1;
        }
        if (discoverAnswers.features.includes("Towing capacity")) {
          if (["F-150", "Silverado", "Ram 1500", "4Runner", "Wrangler", "Tacoma", "Ranger"].includes(model)) score += 1;
        }
        if (discoverAnswers.features.includes("All-wheel drive")) {
          if (["Outback", "4Runner", "Wrangler", "CR-V", "RAV4", "Q5", "X3"].includes(model)) score += 1;
        }
        if (discoverAnswers.features.includes("Luxury/Comfort")) {
          if (["A4", "3 Series", "C-Class", "ES", "LS", "5 Series", "E-Class"].includes(model)) score += 1;
        }
        
        // Score based on style
        if (discoverAnswers.style === "Sporty & Fun") {
          if (["Mustang", "Camaro", "Challenger", "Miata", "86", "Supra", "Corvette", "3 Series"].includes(model)) score += 2;
        } else if (discoverAnswers.style === "Practical & Reliable") {
          if (["Civic", "Corolla", "Camry", "Accord", "CR-V", "RAV4", "Outback"].includes(model)) score += 2;
        } else if (discoverAnswers.style === "Luxurious & Premium") {
          if (["A4", "3 Series", "C-Class", "ES", "LS", "5 Series", "E-Class", "Q5", "X3"].includes(model)) score += 2;
        } else if (discoverAnswers.style === "Rugged & Adventurous") {
          if (["Wrangler", "4Runner", "Bronco", "Outback", "Tacoma", "Ranger", "Cherokee"].includes(model)) score += 2;
        } else if (discoverAnswers.style === "Eco-friendly & Efficient") {
          if (["Prius", "Model 3", "Model Y", "Civic", "Corolla", "Camry", "Accord"].includes(model)) score += 2;
        }
        
        allMakeModels.push({ make, model, score });
      });
    });

    // Sort by AI score (highest first), then shuffle within score groups
    const sorted = allMakeModels.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return Math.random() - 0.5;
    });
    
    // Take top 15 based on AI recommendations
    return sorted.slice(0, 15).map(({ make, model }) => ({ make, model }));
  };

  const handleDiscoverSwipe = (direction: "left" | "right") => {
    if (direction === "right") {
      setDiscoverLikedMakeModels([...discoverLikedMakeModels, discoverMakeModelStack[discoverCurrentIndex]]);
    }
    
    if (discoverCurrentIndex < discoverMakeModelStack.length - 1) {
      setDiscoverCurrentIndex(discoverCurrentIndex + 1);
      setDiscoverSwipeProgress(0);
    } else {
      // End of stack - show top 3
      const top3 = [...discoverLikedMakeModels, ...(direction === "right" ? [discoverMakeModelStack[discoverCurrentIndex]] : [])].slice(0, 3);
      setDiscoverLikedMakeModels(top3);
      setShowDiscoverTop3(true);
    }
  };

  const [discoverTouchStart, setDiscoverTouchStart] = React.useState<number | null>(null);

  const discoverSwipeHandlers = {
    onTouchStart: (e: React.TouchEvent) => {
      setDiscoverTouchStart(e.touches[0].clientX);
    },
    onTouchMove: (e: React.TouchEvent) => {
      if (discoverTouchStart === null) return;
      const currentTouch = e.touches[0].clientX;
      const diff = currentTouch - discoverTouchStart;
      setDiscoverSwipeProgress(diff / 200);
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (discoverTouchStart === null) return;
      const currentTouch = e.changedTouches[0].clientX;
      const diff = currentTouch - discoverTouchStart;
      
      if (Math.abs(diff) > 100) {
        handleDiscoverSwipe(diff > 0 ? "right" : "left");
      }
      
      setDiscoverTouchStart(null);
      setDiscoverSwipeProgress(0);
    },
  };

  // Function to appraise a car and calculate trade-in and private sale values
  const appraiseCar = (car: { make: string; model: string; year: number; mileage: string }) => {
    // Extract numeric mileage
    const numericMileage = parseInt(car.mileage.replace(/[^0-9]/g, '')) || 0;
    
    // Base values by make (simplified market data)
    const baseValues: { [key: string]: number } = {
      'Tesla': 45000,
      'BMW': 55000,
      'Porsche': 95000,
      'Mercedes-Benz': 60000,
      'Audi': 50000,
      'Lexus': 48000,
      'Ford': 35000,
      'Chevrolet': 32000,
      'Toyota': 30000,
      'Honda': 28000,
      'Nissan': 26000,
      'Mazda': 27000,
      'Subaru': 29000,
      'Volkswagen': 31000,
      'Hyundai': 25000,
      'Kia': 24000,
      'Jeep': 38000,
      'Ram': 40000,
      'GMC': 42000,
      'Cadillac': 52000,
      'Decoded': 30000
    };

    const baseValue = baseValues[car.make] || 30000;
    
    // Depreciation calculation
    const currentYear = new Date().getFullYear();
    const age = currentYear - car.year;
    const ageDepreciation = Math.max(0, 1 - (age * 0.12)); // 12% per year
    
    // Mileage depreciation (average 12k miles per year)
    const expectedMileage = age * 12000;
    const mileageDiff = numericMileage - expectedMileage;
    const mileageDepreciation = Math.max(0.5, 1 - (mileageDiff / 100000) * 0.3);
    
    // Calculate values
    const marketValue = baseValue * ageDepreciation * mileageDepreciation;
    const tradeInValue = marketValue * 0.75; // Trade-in is typically 75% of market
    const privateSaleValue = marketValue * 1.1; // Private sale is typically 110% of market
    
    // Add some randomness to simulate market fluctuations (±5%)
    const fluctuation = 0.95 + (Math.random() * 0.1);
    
    return {
      tradeInValue: `$${Math.round(tradeInValue * fluctuation).toLocaleString()}`,
      privateSaleValue: `$${Math.round(privateSaleValue * fluctuation).toLocaleString()}`,
      lastAppraised: new Date().toLocaleDateString()
    };
  };

  const hasActiveFilters = 
    filters.makes.length > 0 || 
    filters.bodyTypes.length > 0 || 
    filters.fuelTypes.length > 0 ||
    filters.transmissions.length > 0 ||
    filters.drivetrains.length > 0 ||
    filters.colors.length > 0 ||
    filters.conditions.length > 0 ||
    filters.priceMin > 0 ||
    filters.priceMax < 300000 ||
    filters.yearMin > 2015 ||
    filters.yearMax < 2024 ||
    filters.mileageMax < 100000;

  const resetFilters = () => {
    setFilters({
      location: 'All Locations',
      priceMin: 0,
      priceMax: 300000,
      yearMin: 2015,
      yearMax: 2024,
      mileageMax: 100000,
      bodyTypes: [],
      fuelTypes: [],
      transmissions: [],
      drivetrains: [],
      colors: [],
      conditions: [],
      makes: [],
      models: [],
      trims: [],
      sellers: [],
      engines: [],
      seatsMin: 0,
      doorsMin: 0,
      equipment: [],
      onlineSince: '',
      keyword: '',
    });
  };

  const handleLike = () => {
    like();
    setTotalSwipes((prev) => prev + 1);
    // Snapshot current filters when liking a car (only if filters are active)
    const hasActiveFilters = 
      filters.makes.length > 0 || 
      filters.bodyTypes.length > 0 || 
      filters.fuelTypes.length > 0 ||
      filters.priceMin > 0 ||
      filters.priceMax < 300000 ||
      filters.yearMin > 2015 ||
      filters.yearMax < 2024;
    
    if (hasActiveFilters && !currentFiltersSnapshot) {
      setCurrentFiltersSnapshot(JSON.parse(JSON.stringify(filters)));
    }
  };

  const handlePass = () => {
    pass();
    setTotalSwipes((prev) => prev + 1);
  };

  const handleSwipeUp = (car: typeof mockCars[number]) => {
    setSwipeUpCar(car);
    setShowSwipeUpModal(true);
  };

  const handleTextSeller = () => {
    if (!swipeUpCar) return;
    
    const preWrittenMessage = `Hi! Is the ${swipeUpCar.year} ${swipeUpCar.make} ${swipeUpCar.model} still available?`;
    
    const existingChat = chats.find(c => c.carId === swipeUpCar.id);
    if (!existingChat) {
      setChats([...chats, { 
        carId: swipeUpCar.id, 
        messages: [{ text: preWrittenMessage, sender: "user", timestamp: new Date() }] 
      }]);
    }
    
    setSelectedChatCarId(swipeUpCar.id);
    setActiveTab("chats");
    setShowSwipeUpModal(false);
    setSwipeUpCar(null);
  };

  const handleAddToList = (listId: string) => {
    if (!swipeUpCar) return;
    
    setCarLists(prev => prev.map(list => 
      list.id === listId 
        ? { ...list, carIds: [...new Set([...list.carIds, swipeUpCar.id])] }
        : list
    ));
    
    // Also like the car
    like();
    
    setShowSwipeUpModal(false);
    setSwipeUpCar(null);
  };

  const handleCreateNewList = () => {
    if (!newListName.trim()) return;
    
    const newList = {
      id: Date.now().toString(),
      name: newListName,
      filters: null,
      carIds: swipeUpCar ? [swipeUpCar.id] : [],
      createdAt: new Date()
    };
    
    setCarLists(prev => [...prev, newList]);
    
    // Also like the car
    if (swipeUpCar) {
      like();
    }
    
    setNewListName("");
    setShowNewListDialog(false);
    setShowSwipeUpModal(false);
    setSwipeUpCar(null);
  };

  const handleCompare = (car1: any, car2: any) => {
    setCompareCars([car1, car2]);
    setCompareDialogOpen(true);
  };

  const createListFromFilters = () => {
    if (!currentFiltersSnapshot) return;
    
    // Get all liked cars that match the current filter snapshot
    const matchingCarIds = likedCars
      .filter(car => {
        // Check if car matches the filter criteria
        if (car.priceValue < currentFiltersSnapshot.priceMin || car.priceValue > currentFiltersSnapshot.priceMax) return false;
        if (car.year < currentFiltersSnapshot.yearMin || car.year > currentFiltersSnapshot.yearMax) return false;
        if (currentFiltersSnapshot.bodyTypes.length > 0 && !currentFiltersSnapshot.bodyTypes.includes(car.bodyType)) return false;
        if (currentFiltersSnapshot.fuelTypes.length > 0 && !currentFiltersSnapshot.fuelTypes.includes(car.fuelType)) return false;
        if (currentFiltersSnapshot.makes.length > 0 && !currentFiltersSnapshot.makes.includes(car.make)) return false;
        return true;
      })
      .map(car => car.id);

    if (matchingCarIds.length === 0) return;

    // Generate list name from filters
    const filterParts = [];
    if (currentFiltersSnapshot.makes.length > 0) filterParts.push(currentFiltersSnapshot.makes.join(', '));
    if (currentFiltersSnapshot.bodyTypes.length > 0) filterParts.push(currentFiltersSnapshot.bodyTypes.join(', '));
    if (currentFiltersSnapshot.priceMin > 0 || currentFiltersSnapshot.priceMax < 300000) {
      filterParts.push(`$${currentFiltersSnapshot.priceMin/1000}k-$${currentFiltersSnapshot.priceMax/1000}k`);
    }
    
    const listName = filterParts.length > 0 ? filterParts.join(' • ') : `List ${carLists.length + 1}`;

    const newList = {
      id: Date.now().toString(),
      name: listName,
      filters: currentFiltersSnapshot,
      carIds: matchingCarIds,
      createdAt: new Date()
    };

    setCarLists(prev => [...prev, newList]);
    setCurrentFiltersSnapshot(null);
  };

  const deleteList = (listId: string) => {
    setCarLists(prev => prev.filter(list => list.id !== listId));
  };

  const handleViewDetails = (car?: any) => {
    const carToExpand = car || currentCar;
    if (!carToExpand) return;
    setExpandedCar(carToExpand);
    setExpandedCarImageIndex(0);
  };

  const handleViewDealerProfile = (dealer: any) => {
    setSelectedDealer(dealer);
    setShowDealerInventoryManagement(false); // Map view - no inventory management
    setDealerProfileOpen(true);
  };

  const handleSendMessage = (carId: number) => {
    const car = likedCars.find(c => c.id === carId) || mockCars.find(c => c.id === carId);
    if (!car) return;
    
    const preWrittenMessage = `Hi! Is the ${car.year} ${car.make} ${car.model} still available?`;
    
    const existingChat = chats.find(c => c.carId === carId);
    if (!existingChat) {
      setChats([...chats, { 
        carId, 
        messages: [{
          id: Date.now(),
          text: preWrittenMessage,
          sender: 'user',
          timestamp: new Date()
        }]
      }]);
    } else {
      setChats(chats.map(chat => 
        chat.carId === carId 
          ? {
              ...chat,
              messages: [...chat.messages, {
                id: Date.now(),
                text: preWrittenMessage,
                sender: 'user',
                timestamp: new Date()
              }]
            }
          : chat
      ));
    }
    
    setActiveTab("chats");
    setSelectedChatCarId(carId);
  };

  const handleOpenChat = (carId: number) => {
    setSelectedChatCarId(carId);
  };

  const handleBackFromChat = () => {
    setSelectedChatCarId(null);
  };

  const handleSendChatMessage = (text: string) => {
    if (!selectedChatCarId) return;
    
    const newMessage = {
      text,
      sender: "user" as const,
      timestamp: new Date(),
    };

    setChats(prevChats =>
      prevChats.map(chat =>
        chat.carId === selectedChatCarId
          ? { ...chat, messages: [...chat.messages, newMessage] }
          : chat
      )
    );
  };

  const minSwipeDistance = 50;
  const fullSwipeDistance = 150;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientY);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStart !== null) {
      setTouchEnd(e.targetTouches[0].clientY);
    }
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 50;
    
    // Reset
    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <>
      {selectedChatCarId ? (
        <ChatDetail
          car={(likedCars.find(c => c.id === selectedChatCarId) || mockCars.find(c => c.id === selectedChatCarId))!}
          messages={chats.find(c => c.carId === selectedChatCarId)?.messages || []}
          onBack={handleBackFromChat}
          onSendMessage={handleSendChatMessage}
          isDarkMode={isDarkMode}
        />
      ) : (
    <div 
      className={`relative h-screen flex ${isDesktop ? 'flex-row' : 'flex-col'} transition-colors duration-300`}
      style={{
        backgroundColor: isDarkMode ? '#000000' : '#f5f3e8',
        color: isDarkMode ? '#ffffff' : '#1a1a1a'
      }}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div 
        className="fixed inset-0 transition-opacity duration-300 pointer-events-none"
        style={{
          background: isDarkMode 
            ? 'radial-gradient(circle at top, rgba(255,215,0,0.12), transparent 55%), radial-gradient(circle at bottom, rgba(0,168,107,0.18), transparent 55%)'
            : 'radial-gradient(circle at top, rgba(255,215,0,0.15), transparent 55%), radial-gradient(circle at bottom, rgba(0,168,107,0.12), transparent 55%)'
        }}
      />
      
      
      {/* Desktop Top Bar with Filters */}
      {activeTab === "explore" && isDesktop && (
        <div className="fixed top-0 left-64 right-0 z-20 flex items-center justify-between px-8 py-4 border-b border-neutral-800" style={{ backgroundColor: isDarkMode ? '#000000' : '#f5f3e8' }}>
          <div className="flex items-center gap-4 flex-1">
            {/* Search Bar */}
            <div className="flex-1 max-w-xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search by make, model, or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      const parsedFilters = parseSearchQuery(searchQuery);
                      setFilters(prev => ({
                        ...prev,
                        makes: parsedFilters.makes ?? prev.makes,
                        models: parsedFilters.models ?? prev.models,
                        bodyTypes: parsedFilters.bodyTypes ?? prev.bodyTypes,
                        fuelTypes: parsedFilters.fuelTypes ?? prev.fuelTypes,
                        colors: parsedFilters.colors ?? prev.colors,
                        conditions: parsedFilters.conditions ?? prev.conditions,
                      }));
                    }
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl outline-none transition-all"
                  style={{
                    backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                    color: isDarkMode ? '#ffffff' : '#1a1a1a',
                    border: `1px solid ${isDarkMode ? '#404040' : '#e5e5e5'}`
                  }}
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Reset Filters Button */}
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="px-4 py-2 flex items-center gap-2 rounded-xl transition-all hover:bg-neutral-800"
                title="Reset all filters"
              >
                <RotateCcw className="w-5 h-5" style={{ color: gold }} />
                <span className="text-sm font-medium" style={{ color: gold }}>Reset</span>
              </button>
            )}
            
            {/* Filters Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="relative flex items-center gap-2 px-4 py-2 rounded-xl transition-all"
              style={{
                background: showFilters 
                  ? `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`
                  : isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(255, 255, 255, 0.8)',
                color: showFilters ? '#fff' : isDarkMode ? '#ffffff' : '#1a1a1a',
                borderColor: isDarkMode ? 'rgba(64, 64, 64, 0.5)' : 'rgba(200, 200, 200, 0.5)',
                borderWidth: '1px',
                borderStyle: 'solid'
              }}
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="text-sm font-semibold">Filters</span>
              {(() => {
                const activeFilterCount = [
                  filters.makes.length,
                  filters.models.length,
                  filters.bodyTypes.length,
                  filters.fuelTypes.length,
                  filters.colors.length,
                  filters.conditions.length,
                  filters.certified ? 1 : 0
                ].reduce((a, b) => a + b, 0);
                
                return activeFilterCount > 0 ? (
                  <div
                    className="w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center text-black"
                    style={{ backgroundColor: gold }}
                  >
                    {activeFilterCount}
                  </div>
                ) : null;
              })()}
            </button>
            
            {/* View Toggle Button */}
            <button
              onClick={() => {
                const views = ["list", "cards", "carousel"] as const;
                const currentIndex = views.indexOf(view);
                const nextIndex = (currentIndex + 1) % views.length;
                setView(views[nextIndex]);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all"
              style={{
                background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                color: '#fff',
              }}
              title={`Current view: ${view}. Click to cycle.`}
            >
              {view === "list" && <List className="w-5 h-5" />}
              {view === "cards" && <LayoutGrid className="w-5 h-5" />}
              {view === "carousel" && <Image className="w-5 h-5" />}
              <span className="text-sm font-semibold capitalize">{view}</span>
            </button>

            {/* Certified Only Toggle */}
            <button
              onClick={() => setFilters({ ...filters, certified: !filters.certified })}
              className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all"
              style={{
                background: filters.certified
                  ? `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`
                  : isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(255, 255, 255, 0.8)',
                color: filters.certified ? '#fff' : isDarkMode ? '#ffffff' : '#1a1a1a',
                borderColor: isDarkMode ? 'rgba(64, 64, 64, 0.5)' : 'rgba(200, 200, 200, 0.5)',
                borderWidth: '1px',
                borderStyle: 'solid'
              }}
            >
              <BadgeCheck className="w-5 h-5" />
              <span className="text-sm font-semibold">Certified</span>
            </button>

            {/* Chats Button */}
            <button
              onClick={() => setActiveTab("chats")}
              className="relative flex items-center gap-2 px-4 py-2 rounded-xl transition-all"
              style={{
                background: activeTab === "chats"
                  ? `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`
                  : isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(255, 255, 255, 0.8)',
                color: activeTab === "chats" ? '#fff' : isDarkMode ? '#ffffff' : '#1a1a1a',
                borderColor: isDarkMode ? 'rgba(64, 64, 64, 0.5)' : 'rgba(200, 200, 200, 0.5)',
                borderWidth: '1px',
                borderStyle: 'solid'
              }}
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-semibold">Chats</span>
              {chats.length > 0 && (
                <span
                  className="w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center"
                  style={{ backgroundColor: gold, color: "#000" }}
                >
                  {chats.length}
                </span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Top Bar with Filters */}
      {activeTab === "explore" && isMobile && (
        <div className="relative z-20 flex items-center justify-between px-4 sm:px-6 py-4">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${jade}20 0%, ${jade}40 100%)`,
                border: `2px solid ${jade}`,
              }}>
              <CarlyLogo size={20} />
            </div>
            <span className="text-lg font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Carly</span>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Search Icon/Bar */}
            <motion.div 
              className={isSearchExpanded ? "fixed left-1/2 top-24" : ""}
              style={{
                zIndex: isSearchExpanded ? 50 : 'auto'
              }}
              initial={false}
              animate={{
                width: isSearchExpanded ? '700px' : 'auto',
                x: isSearchExpanded ? '-50%' : 0,
                y: isSearchExpanded ? 0 : 0,
                opacity: isSearchExpanded ? 1 : 1,
                rotateX: isSearchExpanded ? 0 : 0
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 25,
                mass: 0.8
              }}
            >
              <div 
                className="relative flex items-center rounded-xl transition-all duration-300"
                style={{
                  backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                  borderColor: isSearchExpanded ? jade : (isDarkMode ? 'rgba(64, 64, 64, 0.5)' : 'rgba(200, 200, 200, 0.5)'),
                  borderWidth: isSearchExpanded ? '2px' : '1px',
                  borderStyle: 'solid',
                  boxShadow: isSearchExpanded ? `0 8px 32px ${jade}40` : 'none'
                }}
              >
                {!isSearchExpanded ? (
                  <button
                    onClick={() => setIsSearchExpanded(true)}
                    className="px-3 py-2 flex items-center justify-center rounded-xl transition-all"
                  >
                    <Search className="w-5 h-5" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }} />
                  </button>
                ) : (
                  <>
                    <Search className="w-6 h-6 ml-4 flex-shrink-0" style={{ color: jade }} />
                    <input
                      autoFocus
                      type="text"
                      placeholder="Try: 'Tesla Model 3 under $40000' or 'Red SUV 2020+'"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 px-4 py-3 bg-transparent outline-none text-base"
                      style={{ 
                        color: isDarkMode ? '#ffffff' : '#1a1a1a'
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          setIsSearchExpanded(false);
                          setSearchQuery('');
                        } else if (e.key === 'Enter' && searchQuery.trim()) {
                          // Parse the search query and apply filters
                          const parsedFilters = parseSearchQuery(searchQuery);
                          setFilters(prev => ({
                            ...prev,
                            ...parsedFilters,
                            // Preserve existing values if not specified in search
                            priceMin: parsedFilters.priceMin ?? prev.priceMin,
                            priceMax: parsedFilters.priceMax ?? prev.priceMax,
                            yearMin: parsedFilters.yearMin ?? prev.yearMin,
                            yearMax: parsedFilters.yearMax ?? prev.yearMax,
                            mileageMax: parsedFilters.mileageMax ?? prev.mileageMax,
                            makes: parsedFilters.makes ?? prev.makes,
                            models: parsedFilters.models ?? prev.models,
                            bodyTypes: parsedFilters.bodyTypes ?? prev.bodyTypes,
                            fuelTypes: parsedFilters.fuelTypes ?? prev.fuelTypes,
                            colors: parsedFilters.colors ?? prev.colors,
                            conditions: parsedFilters.conditions ?? prev.conditions,
                          }));
                          setIsSearchExpanded(false);
                          // Show a toast or indicator that filters were applied
                        }
                      }}
                    />
                    <button
                      onClick={() => {
                        if (searchQuery.trim()) {
                          // Parse and apply filters on button click too
                          const parsedFilters = parseSearchQuery(searchQuery);
                          setFilters(prev => ({
                            ...prev,
                            ...parsedFilters,
                            priceMin: parsedFilters.priceMin ?? prev.priceMin,
                            priceMax: parsedFilters.priceMax ?? prev.priceMax,
                            yearMin: parsedFilters.yearMin ?? prev.yearMin,
                            yearMax: parsedFilters.yearMax ?? prev.yearMax,
                            mileageMax: parsedFilters.mileageMax ?? prev.mileageMax,
                            makes: parsedFilters.makes ?? prev.makes,
                            models: parsedFilters.models ?? prev.models,
                            bodyTypes: parsedFilters.bodyTypes ?? prev.bodyTypes,
                            fuelTypes: parsedFilters.fuelTypes ?? prev.fuelTypes,
                            colors: parsedFilters.colors ?? prev.colors,
                            conditions: parsedFilters.conditions ?? prev.conditions,
                          }));
                          setIsSearchExpanded(false);
                        }
                      }}
                      className="px-4 py-2 rounded-lg transition-colors"
                      style={{
                        backgroundColor: searchQuery.trim() ? jade : 'transparent'
                      }}
                    >
                      <Sparkles className="w-5 h-5" style={{ color: searchQuery.trim() ? '#ffffff' : (isDarkMode ? '#ffffff' : '#1a1a1a') }} />
                    </button>
                    <button
                      onClick={() => {
                        setIsSearchExpanded(false);
                        setSearchQuery('');
                      }}
                      className="px-4 py-2 rounded-lg hover:bg-neutral-700/20 transition-colors"
                    >
                      <X className="w-5 h-5" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }} />
                    </button>
                  </>
                )}
              </div>
            </motion.div>

            {/* Reset Filters Button - Show when filters are active */}
            {hasActiveFilters && (
              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={resetFilters}
                className="px-3 py-2 flex items-center justify-center rounded-xl transition-all hover:bg-neutral-700/20"
                title="Reset all filters"
              >
                <RotateCcw
                  className="w-5 h-5"
                  style={{ color: gold }}
                />
              </motion.button>
            )}

            {/* Filters Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="relative flex items-center gap-2 px-3 py-2 rounded-xl transition-all"
              style={{
                background: showFilters 
                  ? `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`
                  : isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(255, 255, 255, 0.8)',
                color: showFilters ? '#fff' : isDarkMode ? '#ffffff' : '#1a1a1a',
                borderColor: isDarkMode ? 'rgba(64, 64, 64, 0.5)' : 'rgba(200, 200, 200, 0.5)',
                borderWidth: '1px',
                borderStyle: 'solid'
              }}
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="text-xs font-semibold hidden sm:inline">Filters</span>
              {(() => {
                const activeFilterCount = 
                  (filters.bodyTypes.length > 0 ? 1 : 0) +
                  (filters.fuelTypes.length > 0 ? 1 : 0) +
                  (filters.transmissions.length > 0 ? 1 : 0) +
                  (filters.drivetrains.length > 0 ? 1 : 0) +
                  (filters.colors.length > 0 ? 1 : 0) +
                  (filters.conditions.length > 0 ? 1 : 0) +
                  (filters.makes.length > 0 ? 1 : 0) +
                  (filters.priceMin > 0 || filters.priceMax < 300000 ? 1 : 0) +
                  (filters.yearMin > 2015 || filters.yearMax < 2024 ? 1 : 0) +
                  (filters.mileageMax < 100000 ? 1 : 0);
                
                return activeFilterCount > 0 ? (
                  <div 
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ backgroundColor: gold }}
                  >
                    {activeFilterCount}
                  </div>
                ) : null;
              })()}
            </button>
            
            {/* View Toggle Button */}
            <button
              onClick={() => {
                const views = ["list", "cards", "carousel"] as const;
                const currentIndex = views.indexOf(view);
                const nextIndex = (currentIndex + 1) % views.length;
                setView(views[nextIndex]);
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all"
              style={{
                background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                color: '#fff',
              }}
              title={`Current view: ${view}. Click to cycle.`}
            >
              {view === "list" && <List className="w-5 h-5" />}
              {view === "cards" && <LayoutGrid className="w-5 h-5" />}
              {view === "carousel" && <Image className="w-5 h-5" />}
              <span className="text-xs font-semibold hidden sm:inline capitalize">{view}</span>
            </button>

            {/* Certified Only Toggle */}
            <button
              onClick={() => setShowCertifiedOnly(!showCertifiedOnly)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all"
              style={{
                background: showCertifiedOnly 
                  ? `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`
                  : isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(255, 255, 255, 0.8)',
                color: showCertifiedOnly ? '#fff' : isDarkMode ? '#ffffff' : '#1a1a1a',
                borderColor: showCertifiedOnly ? jade : isDarkMode ? 'rgba(64, 64, 64, 0.5)' : 'rgba(200, 200, 200, 0.5)',
                borderWidth: '1px',
                borderStyle: 'solid'
              }}
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-semibold hidden sm:inline">Carly Certified</span>
            </button>

            <button
              onClick={() => setActiveTab("chats")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all relative"
              style={{
                background: activeTab === "chats"
                  ? `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`
                  : isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(255, 255, 255, 0.8)',
                color: activeTab === "chats" ? '#fff' : isDarkMode ? '#ffffff' : '#1a1a1a',
                borderColor: isDarkMode ? 'rgba(64, 64, 64, 0.5)' : 'rgba(200, 200, 200, 0.5)',
                borderWidth: '1px',
                borderStyle: 'solid'
              }}
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-semibold">Chats</span>
              {chats.length > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center"
                  style={{ backgroundColor: gold, color: "#000" }}
                >
                  {chats.length}
                </span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && activeTab === "explore" && (
          <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed left-0 top-0 bottom-0 z-50 w-80 overflow-hidden"
          >
            <div 
              className="h-full flex flex-col backdrop-blur-xl shadow-2xl"
              style={{
                background: isDarkMode 
                  ? 'rgba(23, 23, 23, 0.98)'
                  : 'rgba(255, 255, 255, 0.98)',
                borderRight: `1px solid ${isDarkMode ? 'rgba(64, 64, 64, 0.5)' : 'rgba(200, 200, 200, 0.5)'}`
              }}
            >
              {/* Header */}
              <div 
                className="flex items-center justify-between p-4 border-b"
                style={{ borderColor: isDarkMode ? 'rgba(64, 64, 64, 0.5)' : 'rgba(200, 200, 200, 0.5)' }}
              >
                <h3 
                  className="text-lg font-bold flex items-center gap-2"
                  style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}
                >
                  <SlidersHorizontal className="w-5 h-5" style={{ color: jade }} />
                  Filters
                </h3>
                <button
                  onClick={() => {
                    setFilters({
                      location: 'All Locations',
                      priceMin: 0,
                      priceMax: 300000,
                      yearMin: 2015,
                      yearMax: 2024,
                      mileageMax: 100000,
                      bodyTypes: [],
                      fuelTypes: [],
                      transmissions: [],
                      drivetrains: [],
                      colors: [],
                      conditions: [],
                      makes: [],
                      models: [],
                      trims: [],
                      sellers: [],
                      engines: [],
                      seatsMin: 0,
                      doorsMin: 0,
                      equipment: [],
                      onlineSince: '',
                      keyword: '',
                    });
                  }}
                  className="text-sm font-medium transition-colors"
                  style={{ color: jade }}
                >
                  Clear all
                </button>
              </div>

              {/* Filters List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                
                {/* Price Range */}
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <DollarSign className="w-5 h-5" style={{ color: jade }} />
                      <span className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Price</span>
                    </div>
                    <ChevronDown className="w-4 h-4" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="px-3 pt-3 pb-4 space-y-3">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                        <span>${filters.priceMin.toLocaleString()}</span>
                        <span>${filters.priceMax.toLocaleString()}</span>
                      </div>
                      <Slider
                        value={[filters.priceMin, filters.priceMax]}
                        min={0}
                        max={300000}
                        step={5000}
                        onValueChange={([min, max]) => setFilters({ ...filters, priceMin: min, priceMax: max })}
                      />
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* Year Range */}
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5" style={{ color: jade }} />
                      <span className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Year</span>
                    </div>
                    <ChevronDown className="w-4 h-4" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="px-3 pt-3 pb-4 space-y-3">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                        <span>{filters.yearMin}</span>
                        <span>{filters.yearMax}</span>
                      </div>
                      <Slider
                        value={[filters.yearMin, filters.yearMax]}
                        min={2015}
                        max={2024}
                        step={1}
                        onValueChange={([min, max]) => setFilters({ ...filters, yearMin: min, yearMax: max })}
                      />
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* Mileage */}
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <Gauge className="w-5 h-5" style={{ color: jade }} />
                      <span className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Mileage</span>
                    </div>
                    <ChevronDown className="w-4 h-4" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="px-3 pt-3 pb-4 space-y-3">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                        <span>Max: {filters.mileageMax.toLocaleString()} mi</span>
                      </div>
                      <Slider
                        value={[filters.mileageMax]}
                        min={0}
                        max={200000}
                        step={5000}
                        onValueChange={([max]) => setFilters({ ...filters, mileageMax: max })}
                      />
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* Body Type */}
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <Car className="w-5 h-5" style={{ color: jade }} />
                      <span className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Body Type</span>
                    </div>
                    <ChevronDown className="w-4 h-4" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="px-3 pt-3 pb-4 space-y-2">
                    {['Sedan', 'SUV', 'Coupe', 'Truck', 'Hatchback', 'Convertible'].map((type) => (
                      <div key={type} className="flex items-center space-x-2">
                        <Checkbox
                          id={`body-${type}`}
                          checked={filters.bodyTypes.includes(type)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFilters({ ...filters, bodyTypes: [...filters.bodyTypes, type] });
                            } else {
                              setFilters({ ...filters, bodyTypes: filters.bodyTypes.filter(t => t !== type) });
                            }
                          }}
                        />
                        <label htmlFor={`body-${type}`} className="text-sm cursor-pointer" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                          {type}
                        </label>
                      </div>
                    ))}
                  </CollapsibleContent>
                </Collapsible>

                {/* Fuel Type */}
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <Fuel className="w-5 h-5" style={{ color: jade }} />
                      <span className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Fuel Type</span>
                    </div>
                    <ChevronDown className="w-4 h-4" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="px-3 pt-3 pb-4 space-y-2">
                    {['Electric', 'Gasoline', 'Hybrid', 'Diesel'].map((type) => (
                      <div key={type} className="flex items-center space-x-2">
                        <Checkbox
                          id={`fuel-${type}`}
                          checked={filters.fuelTypes.includes(type)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFilters({ ...filters, fuelTypes: [...filters.fuelTypes, type] });
                            } else {
                              setFilters({ ...filters, fuelTypes: filters.fuelTypes.filter(t => t !== type) });
                            }
                          }}
                        />
                        <label htmlFor={`fuel-${type}`} className="text-sm cursor-pointer" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                          {type}
                        </label>
                      </div>
                    ))}
                  </CollapsibleContent>
                </Collapsible>

                {/* Transmission */}
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <Settings className="w-5 h-5" style={{ color: jade }} />
                      <span className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Transmission</span>
                    </div>
                    <ChevronDown className="w-4 h-4" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="px-3 pt-3 pb-4 space-y-2">
                    {['Automatic', 'Manual'].map((type) => (
                      <div key={type} className="flex items-center space-x-2">
                        <Checkbox
                          id={`trans-${type}`}
                          checked={filters.transmissions.includes(type)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFilters({ ...filters, transmissions: [...filters.transmissions, type] });
                            } else {
                              setFilters({ ...filters, transmissions: filters.transmissions.filter(t => t !== type) });
                            }
                          }}
                        />
                        <label htmlFor={`trans-${type}`} className="text-sm cursor-pointer" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                          {type}
                        </label>
                      </div>
                    ))}
                  </CollapsibleContent>
                </Collapsible>

                {/* Drivetrain */}
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <Settings className="w-5 h-5" style={{ color: jade }} />
                      <span className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Drivetrain</span>
                    </div>
                    <ChevronDown className="w-4 h-4" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="px-3 pt-3 pb-4 space-y-2">
                    {['AWD', 'FWD', 'RWD', '4WD'].map((type) => (
                      <div key={type} className="flex items-center space-x-2">
                        <Checkbox
                          id={`drive-${type}`}
                          checked={filters.drivetrains.includes(type)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFilters({ ...filters, drivetrains: [...filters.drivetrains, type] });
                            } else {
                              setFilters({ ...filters, drivetrains: filters.drivetrains.filter(t => t !== type) });
                            }
                          }}
                        />
                        <label htmlFor={`drive-${type}`} className="text-sm cursor-pointer" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                          {type}
                        </label>
                      </div>
                    ))}
                  </CollapsibleContent>
                </Collapsible>

                {/* Make */}
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <Car className="w-5 h-5" style={{ color: jade }} />
                      <span className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Make</span>
                    </div>
                    <ChevronDown className="w-4 h-4" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="px-3 pt-3 pb-4 space-y-2">
                    {['Tesla', 'Porsche', 'BMW', 'Mercedes', 'Audi', 'Toyota', 'Honda'].map((make) => (
                      <div key={make} className="flex items-center space-x-2">
                        <Checkbox
                          id={`make-${make}`}
                          checked={filters.makes.includes(make)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFilters({ ...filters, makes: [...filters.makes, make] });
                            } else {
                              setFilters({ ...filters, makes: filters.makes.filter(m => m !== make) });
                            }
                          }}
                        />
                        <label htmlFor={`make-${make}`} className="text-sm cursor-pointer" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                          {make}
                        </label>
                      </div>
                    ))}
                  </CollapsibleContent>
                </Collapsible>

                {/* Condition */}
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <Car className="w-5 h-5" style={{ color: jade }} />
                      <span className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Condition</span>
                    </div>
                    <ChevronDown className="w-4 h-4" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }} />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="px-3 pt-3 pb-4 space-y-2">
                    {['New', 'Used', 'Certified Pre-Owned'].map((condition) => (
                      <div key={condition} className="flex items-center space-x-2">
                        <Checkbox
                          id={`condition-${condition}`}
                          checked={filters.conditions.includes(condition)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFilters({ ...filters, conditions: [...filters.conditions, condition] });
                            } else {
                              setFilters({ ...filters, conditions: filters.conditions.filter(c => c !== condition) });
                            }
                          }}
                        />
                        <label htmlFor={`condition-${condition}`} className="text-sm cursor-pointer" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                          {condition}
                        </label>
                      </div>
                    ))}
                  </CollapsibleContent>
                </Collapsible>

                {/* Keyword search - keeping this one */}
                <div className="p-3">
                  <div className="flex items-center gap-3 mb-2">
                    <Search className="w-5 h-5" style={{ color: jade }} />
                    <span className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Keyword search</span>
                  </div>
                  <Input
                    placeholder="Search by keyword..."
                    value={filters.keyword}
                    onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                    className="mt-2"
                  />
                </div>

              </div>

              {/* Apply Button */}
              <div 
                className="p-4 border-t"
                style={{ borderColor: isDarkMode ? 'rgba(64, 64, 64, 0.5)' : 'rgba(200, 200, 200, 0.5)' }}
              >
                <button
                  onClick={() => setShowFilters(false)}
                  className="w-full py-3.5 rounded-xl font-semibold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                    boxShadow: `0 8px 24px rgba(0, 168, 107, 0.3)`
                  }}
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div 
        className={`relative z-10 flex-1 flex items-center justify-center ${isMobile ? 'pb-20' : 'ml-64 pt-5'} ${activeTab === "explore" ? "overflow-hidden" : ""}`}
      >
        <AnimatePresence mode="wait">
          {activeTab === "explore" ? (
          <motion.div 
            key="explore"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full h-full flex flex-col items-center justify-center overflow-hidden"
          >
            {isDiscoverMode ? (
              /* Discover Mode Content */
              <div className="w-full h-full flex flex-col overflow-y-auto px-4 py-8">
                <div className="max-w-2xl mx-auto w-full">
                  {!discoverSwipeMode ? (
                  <>
                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="flex justify-between mb-2">
                      {[0, 1, 2, 3, 4].map((step) => (
                        <div
                          key={step}
                          className="flex-1 h-1 mx-1 rounded-full transition-all"
                          style={{
                            backgroundColor: discoverStep >= step ? jade : isDarkMode ? '#404040' : '#d1d5db'
                          }}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-neutral-500 text-center">
                      Step {discoverStep + 1} of 5
                    </p>
                  </div>

                  {/* Question Cards */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={discoverStep}
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -20, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {discoverStep === 0 && (
                        <Card className="border-neutral-700 bg-neutral-800/50 p-6">
                          <h3 className="text-xl font-semibold mb-4">How will you use your car?</h3>
                          <div className="space-y-3">
                            {["Daily commute", "Family trips", "Weekend adventures", "Business/Professional", "Just for fun"].map((option) => (
                              <button
                                key={option}
                                onClick={() => {
                                  setDiscoverAnswers({ ...discoverAnswers, usage: option });
                                  setDiscoverStep(1);
                                }}
                                className="w-full p-4 rounded-lg border-2 transition-all text-left hover:scale-[1.02]"
                                style={{
                                  borderColor: discoverAnswers.usage === option ? jade : isDarkMode ? '#404040' : '#d1d5db',
                                  backgroundColor: discoverAnswers.usage === option ? 'rgba(0, 168, 107, 0.1)' : isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
                                }}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        </Card>
                      )}

                      {discoverStep === 1 && (
                        <Card className="border-neutral-700 bg-neutral-800/50 p-6">
                          <h3 className="text-xl font-semibold mb-4">How many passengers typically?</h3>
                          <div className="space-y-3">
                            {["Just me", "2-3 people", "4-5 people", "6+ people (need 3 rows)"].map((option) => (
                              <button
                                key={option}
                                onClick={() => {
                                  setDiscoverAnswers({ ...discoverAnswers, passengers: option });
                                  setDiscoverStep(2);
                                }}
                                className="w-full p-4 rounded-lg border-2 transition-all text-left hover:scale-[1.02]"
                                style={{
                                  borderColor: discoverAnswers.passengers === option ? jade : isDarkMode ? '#404040' : '#d1d5db',
                                  backgroundColor: discoverAnswers.passengers === option ? 'rgba(0, 168, 107, 0.1)' : isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
                                }}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        </Card>
                      )}

                      {discoverStep === 2 && (
                        <Card className="border-neutral-700 bg-neutral-800/50 p-6">
                          <h3 className="text-xl font-semibold mb-4">What's your budget range?</h3>
                          <div className="space-y-3">
                            {["Under $15k", "$15k - $25k", "$25k - $40k", "$40k - $60k", "$60k+"].map((option) => (
                              <button
                                key={option}
                                onClick={() => {
                                  setDiscoverAnswers({ ...discoverAnswers, budget: option });
                                  setDiscoverStep(3);
                                }}
                                className="w-full p-4 rounded-lg border-2 transition-all text-left hover:scale-[1.02]"
                                style={{
                                  borderColor: discoverAnswers.budget === option ? jade : isDarkMode ? '#404040' : '#d1d5db',
                                  backgroundColor: discoverAnswers.budget === option ? 'rgba(0, 168, 107, 0.1)' : isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
                                }}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        </Card>
                      )}

                      {discoverStep === 3 && (
                        <Card className="border-neutral-700 bg-neutral-800/50 p-6">
                          <h3 className="text-xl font-semibold mb-4">What features matter most? (Select all that apply)</h3>
                          <div className="space-y-3">
                            {["Fuel efficiency", "Safety features", "Technology/Infotainment", "Cargo space", "Towing capacity", "All-wheel drive", "Luxury/Comfort"].map((option) => (
                              <button
                                key={option}
                                onClick={() => {
                                  const features = discoverAnswers.features.includes(option)
                                    ? discoverAnswers.features.filter(f => f !== option)
                                    : [...discoverAnswers.features, option];
                                  setDiscoverAnswers({ ...discoverAnswers, features });
                                }}
                                className="w-full p-4 rounded-lg border-2 transition-all text-left hover:scale-[1.02]"
                                style={{
                                  borderColor: discoverAnswers.features.includes(option) ? jade : isDarkMode ? '#404040' : '#d1d5db',
                                  backgroundColor: discoverAnswers.features.includes(option) ? 'rgba(0, 168, 107, 0.1)' : isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
                                }}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                          <Button
                            onClick={() => setDiscoverStep(4)}
                            disabled={discoverAnswers.features.length === 0}
                            className="w-full mt-6 py-6"
                            style={{
                              background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                              color: '#fff'
                            }}
                          >
                            Continue
                          </Button>
                        </Card>
                      )}

                      {discoverStep === 4 && (
                        <Card className="border-neutral-700 bg-neutral-800/50 p-6">
                          <h3 className="text-xl font-semibold mb-4">What style appeals to you?</h3>
                          <div className="space-y-3">
                            {["Sporty & Fun", "Practical & Reliable", "Luxurious & Premium", "Rugged & Adventurous", "Eco-friendly & Efficient"].map((option) => (
                              <button
                                key={option}
                                onClick={() => {
                                  setDiscoverAnswers({ ...discoverAnswers, style: option });
                                }}
                                className="w-full p-4 rounded-lg border-2 transition-all text-left hover:scale-[1.02]"
                                style={{
                                  borderColor: discoverAnswers.style === option ? jade : isDarkMode ? '#404040' : '#d1d5db',
                                  backgroundColor: discoverAnswers.style === option ? 'rgba(0, 168, 107, 0.1)' : isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
                                }}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                          {discoverAnswers.style && (
                            <Button
                              onClick={() => {
                                const stack = generateDiscoverStack();
                                setDiscoverMakeModelStack(stack);
                                setDiscoverSwipeMode(true);
                                setDiscoverCurrentIndex(0);
                                setDiscoverLikedMakeModels([]);
                                setShowDiscoverTop3(false);
                              }}
                              className="w-full mt-6 py-6 text-lg font-semibold"
                              style={{
                                background: `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`,
                                color: '#000'
                              }}
                            >
                              Find My Perfect Car
                            </Button>
                          )}
                        </Card>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Back Button */}
                  {discoverStep > 0 && discoverStep < 4 && (
                    <Button
                      onClick={() => setDiscoverStep(discoverStep - 1)}
                      variant="ghost"
                      className="w-full mt-4"
                    >
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                  )}
                  </>
                  ) : showDiscoverTop3 ? (
                    /* Top 3 Results */
                    <div className="space-y-6">
                      <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold mb-2">Your Top 3 Matches!</h3>
                        <p className="text-neutral-400">Based on your preferences, here are the cars we think you'll love</p>
                      </div>

                      <div className="space-y-4">
                        {discoverLikedMakeModels.map((item, index) => (
                          <Card key={index} className="border-neutral-700 bg-neutral-800/50 p-6">
                            <div className="flex items-center gap-4">
                              <div 
                                className="w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold"
                                style={{
                                  background: index === 0 ? `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)` : 
                                             index === 1 ? 'linear-gradient(135deg, #C0C0C0 0%, #A8A8A8 100%)' :
                                             'linear-gradient(135deg, #CD7F32 0%, #B87333 100%)',
                                  color: '#000'
                                }}
                              >
                                {index + 1}
                              </div>
                              <div className="flex-1">
                                <h4 className="text-xl font-semibold">{item.make} {item.model}</h4>
                                <p className="text-sm text-neutral-400">Perfect match for your needs</p>
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>

                      <div className="space-y-3 mt-8">
                        <Button
                          onClick={() => {
                            setIsDiscoverMode(false);
                            setDiscoverStep(0);
                            setDiscoverSwipeMode(false);
                            setShowDiscoverTop3(false);
                          }}
                          className="w-full py-6 text-lg font-semibold"
                          style={{
                            background: `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`,
                            color: '#000'
                          }}
                        >
                          Start Browsing Cars
                        </Button>
                        <Button
                          onClick={() => {
                            setDiscoverStep(0);
                            setDiscoverSwipeMode(false);
                            setShowDiscoverTop3(false);
                            setDiscoverLikedMakeModels([]);
                          }}
                          variant="ghost"
                          className="w-full"
                        >
                          Start Over
                        </Button>
                      </div>
                    </div>
                  ) : (
                    /* Swipe Mode */
                    <div className="relative h-[600px] flex items-center justify-center">
                      <div className="text-center mb-4 absolute top-0 left-0 right-0">
                        <p className="text-sm text-neutral-400">
                          Swipe right on makes/models you like • {discoverCurrentIndex + 1} of {discoverMakeModelStack.length}
                        </p>
                      </div>

                      {discoverCurrentIndex < discoverMakeModelStack.length && (
                        <motion.div
                          {...discoverSwipeHandlers}
                          className="absolute w-full max-w-md"
                          animate={{
                            x: discoverSwipeProgress * 100,
                            rotate: discoverSwipeProgress * 10,
                          }}
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        >
                          <Card className="border-neutral-700 bg-neutral-800/50 p-8 text-center">
                            <div className="space-y-6">
                              <div>
                                <h3 className="text-3xl font-bold mb-2">
                                  {discoverMakeModelStack[discoverCurrentIndex].make}
                                </h3>
                                <p className="text-5xl font-bold" style={{ color: gold }}>
                                  {discoverMakeModelStack[discoverCurrentIndex].model}
                                </p>
                              </div>
                              
                              <div className="flex gap-4 justify-center pt-8">
                                <button
                                  onClick={() => handleDiscoverSwipe("left")}
                                  className="w-16 h-16 rounded-full flex items-center justify-center transition-all hover:scale-110"
                                  style={{
                                    backgroundColor: 'rgba(239, 68, 68, 0.2)',
                                    border: '2px solid rgb(239, 68, 68)'
                                  }}
                                >
                                  <X className="w-8 h-8" style={{ color: 'rgb(239, 68, 68)' }} />
                                </button>
                                <button
                                  onClick={() => handleDiscoverSwipe("right")}
                                  className="w-16 h-16 rounded-full flex items-center justify-center transition-all hover:scale-110"
                                  style={{
                                    backgroundColor: `rgba(0, 168, 107, 0.2)`,
                                    border: `2px solid ${jade}`
                                  }}
                                >
                                  <Heart className="w-8 h-8" style={{ color: jade }} />
                                </button>
                              </div>
                            </div>
                          </Card>
                        </motion.div>
                      )}

                      {/* Progress indicator */}
                      <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-1">
                        {discoverMakeModelStack.map((_, index) => (
                          <div
                            key={index}
                            className="w-2 h-2 rounded-full transition-all"
                            style={{
                              backgroundColor: index < discoverCurrentIndex ? jade : 
                                             index === discoverCurrentIndex ? gold :
                                             isDarkMode ? '#404040' : '#d1d5db'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Normal Explore Mode */
              <>
              {view === "list" ? (
                /* List View */
                <div className="w-full h-full overflow-y-auto px-2 sm:px-4 py-4">
                  <div className="max-w-6xl mx-auto space-y-3 sm:space-y-4">
                    {remainingCars.length === 0 ? (
                      <div className="flex flex-col items-center justify-center text-white px-4 py-12">
                        <div className="w-full max-w-md text-center space-y-4">
                          <div className="inline-flex items-center gap-2 rounded-full bg-neutral-900/80 px-4 py-1 border border-neutral-800/80">
                            <Sparkles className="w-4 h-4" color={gold} />
                            <span className="text-xs tracking-[0.18em] uppercase text-neutral-300">
                              You&apos;re all caught up
                            </span>
                          </div>
                          <h1 className="text-2xl font-semibold">No more cars in your stack</h1>
                          <p className="text-sm text-neutral-400">
                            Check your matches, or refresh your stack to keep exploring curated cars
                            picked for you.
                          </p>
                        </div>
                      </div>
                    ) : (
                      remainingCars.map((car) => (
                        <ListItem
                          key={car.id}
                          car={car}
                          isDarkMode={isDarkMode}
                          handleViewDetails={handleViewDetails}
                          like={like}
                          pass={pass}
                          onScheduleTestDrive={(car) => {
                            setExpandedCar(car);
                            setShowScheduler(true);
                          }}
                          onViewDealerProfile={handleViewDealerProfile}
                        />
                      ))
                    )}
                  </div>
                </div>
              ) : view === "carousel" ? (
                /* Carousel View */
                <div className="w-full h-full overflow-y-auto">
                  {remainingCars.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-white px-4 py-12">
                      <div className="w-full max-w-md text-center space-y-4">
                        <div className="inline-flex items-center gap-2 rounded-full bg-neutral-900/80 px-4 py-1 border border-neutral-800/80">
                          <Sparkles className="w-4 h-4" color={gold} />
                          <span className="text-xs tracking-[0.18em] uppercase text-neutral-300">
                            You&apos;re all caught up
                          </span>
                        </div>
                        <h1 className="text-2xl font-semibold">No more cars in your stack</h1>
                        <p className="text-sm text-neutral-400">
                          Check your matches, or refresh your stack to keep exploring curated cars
                          picked for you.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <CarouselTimelineCardDesign 
                      car={remainingCars[0]} 
                      onLike={like}
                      onPass={pass}
                    />
                  )}
                </div>
              ) : view === "splitscreen" ? (
                /* Split Screen View - COMMENTED OUT */
                <div className="w-full h-full overflow-hidden">
                  <div className="flex flex-col items-center justify-center text-white px-4 py-12">
                    <p className="text-neutral-400">Split screen view is currently disabled</p>
                  </div>
                </div>
                // {remainingCars.length === 0 ? (
                //   <div className="flex flex-col items-center justify-center text-white px-4 py-12">
                //     <div className="w-full max-w-md text-center space-y-4">
                //       <div className="inline-flex items-center gap-2 rounded-full bg-neutral-900/80 px-4 py-1 border border-neutral-800/80">
                //         <Sparkles className="w-4 h-4" color={gold} />
                //         <span className="text-xs tracking-[0.18em] uppercase text-neutral-300">
                //           You&apos;re all caught up
                //         </span>
                //       </div>
                //       <h1 className="text-2xl font-semibold">No more cars in your stack</h1>
                //       <p className="text-sm text-neutral-400">
                //         Check your matches, or refresh your stack to keep exploring curated cars
                //         picked for you.
                //       </p>
                //     </div>
                //   </div>
                // ) : (
                //   <SplitScreenCardDesign 
                //     car={remainingCars[0]} 
                //     onLike={like}
                //     onPass={pass}
                //   />
                // )}
              ) : (
                /* Card View */
                <>
              {hasMore && currentCar ? (
                isDesktop ? (
                  /* Desktop - Centered Card View */
                  <div className="w-full h-full flex items-center justify-center px-8">
                    <AnimatePresence mode="popLayout">
                      <motion.div
                        key={currentCar.id}
                        initial={{ y: 40, opacity: 0, scale: 0.98 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        exit={{ y: -40, opacity: 0, scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 260, damping: 24 }}
                        className="w-full max-w-xl"
                      >
                        <CarCard
                          car={currentCar}
                          onLike={handleLike}
                          onPass={handlePass}
                          onViewDetails={() => setExpandedCar(currentCar)}
                          onSwipeUp={() => handleSwipeUp(currentCar)}
                          isDarkMode={isDarkMode}
                          onScheduleTestDrive={() => {
                            setExpandedCar(currentCar);
                            setShowScheduler(true);
                          }}
                          onViewDealerProfile={handleViewDealerProfile}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                ) : (
                  /* Mobile - Original Card View */
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={currentCar.id}
                      initial={{ y: 40, opacity: 0, scale: 0.98 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: -40, opacity: 0, scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 260, damping: 24 }}
                      className="w-full flex justify-center"
                    >
                      <CarCard
                        car={currentCar}
                        onLike={handleLike}
                        onPass={handlePass}
                        onViewDetails={handleViewDetails}
                        onSwipeUp={() => handleSwipeUp(currentCar)}
                        isDarkMode={isDarkMode}
                        onScheduleTestDrive={() => {
                          setExpandedCar(currentCar);
                          setShowScheduler(true);
                        }}
                        onViewDealerProfile={handleViewDealerProfile}
                      />
                    </motion.div>
                  </AnimatePresence>
                )
            ) : (
              <div className="flex flex-col items-center justify-center text-white px-4">
                <div className="w-full max-w-md text-center space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-neutral-900/80 px-4 py-1 border border-neutral-800/80">
                    <Sparkles className="w-4 h-4" color={gold} />
                    <span className="text-xs tracking-[0.18em] uppercase text-neutral-300">
                      You&apos;re all caught up
                    </span>
                  </div>
                  <h1 className="text-2xl font-semibold">No more cars in your stack</h1>
                  <p className="text-sm text-neutral-400">
                    Check your matches, or refresh your stack to keep exploring curated cars
                    picked for you.
                  </p>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <Button
                      className="font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
                      style={{
                        background: `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`,
                        boxShadow: `0 8px 24px rgba(255, 215, 0, 0.3)`,
                        color: '#000'
                      }}
                      onClick={() => setActiveTab("matches")}
                    >
                      View matches
                    </Button>
                    <Button
                      className="font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
                      style={{
                        background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                        boxShadow: `0 8px 24px rgba(0, 168, 107, 0.3)`,
                        color: '#fff'
                      }}
                      onClick={reset}
                    >
                      Restart stack
                    </Button>
                  </div>
                </div>
              </div>
            )}
            
            </>
            )}
            </>
            )}\n          </motion.div>
        ) : activeTab === "matches" ? (
          <motion.div 
            key="matches"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full h-full flex flex-col"
          >
            <div className={`sticky z-20 px-6 pb-6 flex-shrink-0 backdrop-blur-xl ${isMobile ? 'top-0 pt-6' : 'top-0 pt-8'}`} style={{
              background: isDarkMode 
                ? 'linear-gradient(180deg, rgba(10, 10, 10, 0.95) 0%, rgba(10, 10, 10, 0.85) 100%)'
                : 'linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 249, 250, 0.85) 100%)',
              borderBottom: `1px solid ${isDarkMode ? 'rgba(0, 168, 107, 0.2)' : 'rgba(0, 168, 107, 0.15)'}`
            }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${jade}20 0%, ${jade}40 100%)`,
                      border: `2px solid ${jade}`,
                    }}>
                    <Heart className="w-5 h-5 fill-current" style={{ color: jade }} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">
                      {selectedListId && !showListsView 
                        ? carLists.find(l => l.id === selectedListId)?.name || 'List'
                        : 'Liked Cars'}
                    </h2>
                    <p className="text-sm" style={{ color: jade }}>{likedCars.length} {likedCars.length === 1 ? 'car' : 'cars'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {selectedListId && !showListsView && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedListId(null)}
                      className="text-xs"
                    >
                      <ArrowLeft className="w-4 h-4 mr-1" />
                      Back to All
                    </Button>
                  )}
                  {currentFiltersSnapshot && !showListsView && (
                    <Button
                      onClick={createListFromFilters}
                      size="sm"
                      style={{ backgroundColor: jade, color: "#fff" }}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Create List
                    </Button>
                  )}
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => setShowListsView(!showListsView)}
                    style={showListsView ? { backgroundColor: jade, color: "#fff" } : { backgroundColor: gold, color: "#000" }}
                  >
                    <List className="w-4 h-4 mr-1" />
                    Lists ({carLists.length})
                  </Button>
                  {selectedForCompare && !showListsView && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedForCompare(null)}
                      className="text-xs"
                    >
                      Cancel Compare
                    </Button>
                  )}
                </div>
              </div>
              <p className="text-sm text-neutral-400">
                {showListsView 
                  ? "Organize your liked cars into custom lists"
                  : selectedForCompare 
                    ? "Select another car to compare" 
                    : currentFiltersSnapshot
                      ? "Create a list from your current filter selection"
                      : "Your collection of favorite cars"}
              </p>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 scroll-smooth">
              <div className="max-w-2xl mx-auto w-full pb-4 pt-2">
                {showListsView ? (
                  // Lists View
                  <div className="space-y-4">
                    {carLists.length === 0 ? (
                      <div className="text-center py-12 text-neutral-400">
                        <List className="w-12 h-12 mx-auto mb-4 opacity-30" />
                        <p>No lists created yet</p>
                        <p className="text-sm mt-2">Like cars while using filters to create organized lists</p>
                      </div>
                    ) : (
                      carLists.map((list) => {
                        const listCars = likedCars.filter(car => list.carIds.includes(car.id));
                        return (
                          <Card
                            key={list.id}
                            className="overflow-hidden bg-neutral-800/50 border-neutral-700 cursor-pointer hover:border-neutral-600 transition-colors"
                            onClick={() => {
                              setSelectedListId(list.id);
                              setShowListsView(false);
                            }}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                  <h3 className="font-semibold text-lg">{list.name}</h3>
                                  <p className="text-sm text-neutral-400 mt-1">
                                    {listCars.length} {listCars.length === 1 ? 'car' : 'cars'} • Created {new Date(list.createdAt).toLocaleDateString()}
                                  </p>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteList(list.id);
                                  }}
                                  className="text-red-400 hover:text-red-300"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                              
                              {listCars.length > 0 && (
                                <div className="grid grid-cols-3 gap-2 mt-3">
                                  {listCars.slice(0, 3).map((car) => (
                                    <div
                                      key={car.id}
                                      className="relative aspect-video rounded overflow-hidden"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <img
                                        src={car.image}
                                        alt={`${car.make} ${car.model}`}
                                        className="w-full h-full object-cover"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2">
                                        <p className="text-xs text-white font-medium truncate">
                                          {car.year} {car.make}
                                        </p>
                                      </div>
                                    </div>
                                  ))}
                                  {listCars.length > 3 && (
                                    <div className="aspect-video rounded bg-neutral-700/50 flex items-center justify-center">
                                      <span className="text-sm text-neutral-400">+{listCars.length - 3}</span>
                                    </div>
                                  )}
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        );
                      })
                    )}
                  </div>
                ) : (() => {
                  const displayCars = selectedListId 
                    ? likedCars.filter(car => {
                        const list = carLists.find(l => l.id === selectedListId);
                        return list?.carIds.includes(car.id);
                      })
                    : likedCars;
                  
                  return displayCars.length === 0 ? (
                    <div className="text-center py-12 text-neutral-400">
                      <Heart className="w-12 h-12 mx-auto mb-4 opacity-30" />
                      <p>No {selectedListId ? 'cars in this list' : 'liked cars'} yet</p>
                      <p className="text-sm mt-2">{selectedListId ? 'Add cars to this list from the swipe view' : 'Start swiping to find your favorites!'}</p>
                    </div>
                  ) : (
                  <div className="grid gap-4 mt-4">
                  {displayCars.map((car) => (
                    <Card
                      key={car.id}
                      className={`overflow-hidden bg-neutral-800/50 border-neutral-700 hover:border-neutral-600 transition-colors cursor-pointer`}
                      style={{
                        borderColor: selectedForCompare?.id === car.id ? jade : undefined,
                        boxShadow: selectedForCompare?.id === car.id ? `0 0 0 2px ${jade}` : undefined
                      }}
                      onClick={() => {
                        if (selectedForCompare) {
                          if (selectedForCompare.id === car.id) {
                            setSelectedForCompare(null);
                          } else {
                            handleCompare(selectedForCompare, car);
                            setSelectedForCompare(null);
                          }
                        } else {
                          setExpandedCar(car);
                          setExpandedCarImageIndex(0);
                        }
                      }}
                    >
                      <div className="flex gap-4">
                        <img
                          src={car.image}
                          alt={`${car.make} ${car.model}`}
                          className="w-32 h-32 object-cover"
                        />
                        <CardContent className="flex-1 p-4">
                          <h3 className="font-semibold text-lg">
                            {car.year} {car.make} {car.model}
                          </h3>
                          <p className="text-2xl font-bold mt-1" style={{ color: gold }}>
                            {car.price}
                          </p>
                          <div className="flex gap-4 mt-2 text-sm text-neutral-400">
                            <span>{formatDistance(car.mileage)}</span>
                            <span>•</span>
                            <span>{car.location}</span>
                          </div>
                          <div className="flex gap-3 mt-2 text-xs text-neutral-500">
                            <span>VIN: <span className="font-mono">{car.vin}</span></span>
                            <span>•</span>
                            <span>Stock: {car.stockNumber}</span>
                          </div>
                          <div className="mt-3">
                            <p className="text-sm font-medium text-neutral-300">
                              {car.dealer.name}
                            </p>
                            <p className="text-xs text-neutral-500">{car.dealer.phone}</p>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <div className="flex-1">
                              <CarfaxButton 
                                vin={car.vin}
                                carfaxUrl={car.carfaxUrl}
                                compact={false}
                                variant="yellow"
                              />
                            </div>
                            <Button
                              onClick={(e) => {
                                e.stopPropagation();
                                onViewDealerProfile?.(car.dealer);
                              }}
                              variant="outline"
                              className="flex-1"
                            >
                              <User className="w-4 h-4 mr-2" />
                              Dealer
                            </Button>
                            <Button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (selectedForCompare?.id === car.id) {
                                  setSelectedForCompare(null);
                                } else if (selectedForCompare) {
                                  handleCompare(selectedForCompare, car);
                                  setSelectedForCompare(null);
                                } else {
                                  setSelectedForCompare(car);
                                }
                              }}
                              variant="outline"
                              className="flex-1"
                              style={{
                                borderColor: selectedForCompare?.id === car.id ? jade : undefined,
                                backgroundColor: selectedForCompare?.id === car.id ? `${jade}20` : undefined,
                                color: selectedForCompare?.id === car.id ? jade : undefined
                              }}
                            >
                              <GitCompare className="w-4 h-4 mr-2" />
                              {selectedForCompare?.id === car.id ? 'Selected' : 'Compare'}
                            </Button>
                            <Button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSendMessage(car.id);
                              }}
                              className="flex-1"
                              style={{ backgroundColor: jade, color: "#fff" }}
                            >
                              <MessageCircle className="w-4 h-4 mr-2" />
                              Chat
                            </Button>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  ))}
                  </div>
                  );
                })()}
              </div>
            </div>
          </motion.div>
        ) : activeTab === "chats" ? (
          <motion.div 
            key="chats"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full h-full flex flex-col"
          >
            <div className={`sticky z-20 px-6 pb-6 flex-shrink-0 backdrop-blur-xl ${isMobile ? 'top-0 pt-6' : 'top-0 pt-8'}`} style={{
              background: isDarkMode 
                ? 'linear-gradient(180deg, rgba(10, 10, 10, 0.95) 0%, rgba(10, 10, 10, 0.85) 100%)'
                : 'linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 249, 250, 0.85) 100%)',
              borderBottom: `1px solid ${isDarkMode ? 'rgba(0, 168, 107, 0.2)' : 'rgba(0, 168, 107, 0.15)'}`
            }}>
              <div className="flex items-center gap-3 mb-2">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${jade}20 0%, ${jade}40 100%)`,
                    border: `2px solid ${jade}`,
                  }}>
                  <MessageCircle className="w-5 h-5" style={{ color: jade }} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">
                    Chats
                  </h2>
                  <p className="text-sm" style={{ color: jade }}>{chats.length} {chats.length === 1 ? 'conversation' : 'conversations'}</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 scroll-smooth">
              <div className="max-w-2xl mx-auto w-full pb-4">
                {chats.length === 0 ? (
                  <div className="text-center py-12 text-neutral-400">
                    <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-30" />
                    <p>No chats yet</p>
                    <p className="text-sm mt-2">Message a seller from your liked cars!</p>
                  </div>
                ) : (
                  <div className="grid gap-4">
                  {chats.map((chat) => {
                    const car = likedCars.find(c => c.id === chat.carId);
                    if (!car) return null;
                    return (
                      <Card
                        key={chat.carId}
                        onClick={() => handleOpenChat(chat.carId)}
                        className="overflow-hidden bg-neutral-800/50 border-neutral-700 hover:border-neutral-600 transition-colors cursor-pointer"
                      >
                        <div className="flex gap-4 p-4">
                          <img
                            src={car.image}
                            alt={`${car.make} ${car.model}`}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold">
                              {car.year} {car.make} {car.model}
                            </h3>
                            <p className="text-sm text-neutral-400 mt-1">
                              {car.dealer.name}
                            </p>
                            <p className="text-xs text-neutral-500 mt-2">
                              {chat.messages.length === 0 
                                ? "Start a conversation" 
                                : `${chat.messages.length} message${chat.messages.length > 1 ? 's' : ''}`}
                            </p>
                          </div>
                          <MessageCircle className="w-5 h-5 text-neutral-500" />
                        </div>
                      </Card>
                    );
                  })}
                </div>
              )}
              </div>
            </div>
          </motion.div>
        ) : activeTab === "profile" ? (
          <motion.div 
            key="profile"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full max-w-2xl px-4 py-6"
          >
            {profileView === "main" ? (
              <>
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${jade}20 0%, ${jade}40 100%)`,
                          border: `2px solid ${jade}`,
                        }}>
                        <User className="w-5 h-5" style={{ color: jade }} />
                      </div>
                      <h2 className="text-2xl font-bold tracking-tight">Profile</h2>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {/* Preferences Button - Desktop Only */}
                      <button
                        onClick={() => setShowPreferences(true)}
                        className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full transition-all hover:scale-105"
                        style={{
                          background: isDarkMode 
                            ? `linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)`
                            : `linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)`,
                          boxShadow: isDarkMode
                            ? `0 4px 16px rgba(0, 168, 107, 0.2)`
                            : `0 4px 16px rgba(255, 215, 0, 0.2)`,
                          border: `2px solid ${isDarkMode ? jade : gold}`
                        }}
                      >
                        <Settings className="w-4 h-4" style={{ color: isDarkMode ? jade : gold }} />
                        <span className="text-xs font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Preferences</span>
                      </button>

                      {/* Theme Toggle - Mobile Only */}
                      <button
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className="md:hidden relative flex items-center gap-2 px-4 py-2 rounded-full transition-all hover:scale-105"
                        style={{
                          background: isDarkMode 
                            ? `linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)`
                            : `linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)`,
                          boxShadow: isDarkMode
                            ? `0 4px 16px rgba(0, 168, 107, 0.2)`
                            : `0 4px 16px rgba(255, 215, 0, 0.2)`,
                          border: `2px solid ${isDarkMode ? jade : gold}`
                        }}
                      >
                        {isDarkMode ? (
                          <>
                            <Moon className="w-4 h-4" style={{ color: jade }} />
                            <span className="text-xs font-semibold text-white">Dark</span>
                          </>
                        ) : (
                          <>
                            <Sun className="w-4 h-4" style={{ color: gold }} />
                            <span className="text-xs font-semibold text-black">Light</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <p className="text-neutral-400 text-sm">Sign in to save your matches and preferences</p>
                </div>

                <div className="space-y-4">
                  {/* Sign In and Create Account Buttons */}
                  <Button
                    onClick={() => setProfileView("signin")}
                    className="w-full py-6 text-lg font-semibold rounded-lg transition-all"
                    style={{ 
                      background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                      boxShadow: `0 8px 32px rgba(0, 168, 107, 0.3)`
                    }}
                  >
                    Sign In
                  </Button>

                  <Button
                    onClick={() => setProfileView("signup")}
                    className="w-full py-6 text-lg font-semibold rounded-lg transition-all"
                    style={{ 
                      background: `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`,
                      color: '#000',
                      boxShadow: `0 8px 32px rgba(255, 215, 0, 0.3)`
                    }}
                  >
                    Create Account
                  </Button>

                  {/* Dealer Login Button */}
                  <Button
                    onClick={() => setProfileView("dealer-login")}
                    className="w-full py-6 text-lg font-semibold rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                    style={{ 
                      background: isDarkMode 
                        ? `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`
                        : `linear-gradient(135deg, ${gold} 0%, #ffd700 100%)`,
                      border: `2px solid ${gold}`,
                      color: '#1a1a1a',
                      boxShadow: `0 8px 32px rgba(255, 215, 0, 0.3)`
                    }}
                  >
                    <Building2 className="w-5 h-5 mr-2" />
                    Dealer Login
                  </Button>

                  {/* Statistics Button */}
                  <Button
                    onClick={() => setShowStats(true)}
                    className="w-full py-6 text-lg font-semibold rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                    style={{ 
                      background: isDarkMode 
                        ? `linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%)`
                        : `linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)`,
                      border: `2px solid ${jade}`,
                      color: isDarkMode ? '#ffffff' : '#1a1a1a',
                      boxShadow: `0 8px 32px rgba(0, 168, 107, 0.2)`
                    }}
                  >
                    <BarChart3 className="w-5 h-5 mr-2" style={{ color: jade }} />
                    View Statistics
                  </Button>

                  {/* Upcoming Features Button */}
                  <Button
                    onClick={() => setProfileView("features")}
                    className="w-full py-6 text-lg font-semibold rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                    style={{ 
                      background: isDarkMode 
                        ? `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`
                        : `linear-gradient(135deg, ${gold} 0%, #ffd700 100%)`,
                      border: `2px solid ${gold}`,
                      color: '#1a1a1a',
                      boxShadow: `0 8px 32px rgba(255, 215, 0, 0.3)`
                    }}
                  >
                    <Zap className="w-5 h-5 mr-2" />
                    Upcoming Features
                  </Button>

                  {/* Discover Mode Button */}
                  <Button
                    onClick={() => {
                      setIsDiscoverMode(!isDiscoverMode);
                      if (!isDiscoverMode) {
                        setDiscoverStep(0);
                        setDiscoverAnswers({
                          usage: "",
                          passengers: "",
                          budget: "",
                          features: [],
                          style: ""
                        });
                        setDiscoverSwipeMode(false);
                        setShowDiscoverTop3(false);
                      }
                      setActiveTab("explore");
                    }}
                    className="w-full py-6 text-lg font-semibold rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                    style={{ 
                      background: isDarkMode 
                        ? `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`
                        : `linear-gradient(135deg, ${gold} 0%, #FFD700 100%)`,
                      border: `2px solid ${gold}`,
                      color: '#1a1a1a',
                      boxShadow: `0 8px 32px rgba(255, 215, 0, 0.3)`
                    }}
                  >
                    <Compass className="w-5 h-5 mr-2" />
                    {isDiscoverMode ? 'Exit Discover Mode' : 'Start Discover Mode'}
                  </Button>

                  {/* My Car Inventory Section */}
                  <div className="mt-8 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Car className="w-5 h-5" style={{ color: gold }} />
                        <h3 className="text-xl font-semibold">My Car Inventory</h3>
                      </div>
                      <Button
                        onClick={() => {
                          setShowAddCarDialog(true);
                          setAddCarMethod(null);
                          setVinNumber("");
                          setManualCarData({
                            make: "",
                            model: "",
                            year: "",
                            price: "",
                            mileage: "",
                            description: ""
                          });
                        }}
                        className="px-4 py-2 text-sm font-semibold rounded-lg transition-all hover:scale-105"
                        style={{ 
                          background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                          color: '#fff',
                          boxShadow: `0 4px 16px rgba(0, 168, 107, 0.3)`
                        }}
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Add Car
                      </Button>
                    </div>

                    {myCarInventory.length === 0 ? (
                      <div 
                        className="p-8 rounded-lg text-center"
                        style={{
                          background: isDarkMode 
                            ? `linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%)`
                            : `linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)`,
                          border: `2px dashed ${isDarkMode ? '#404040' : '#d0d0d0'}`
                        }}
                      >
                        <Car className="w-12 h-12 mx-auto mb-3 opacity-40" />
                        <p className="text-neutral-500 text-sm">No cars in your inventory yet</p>
                        <p className="text-neutral-600 text-xs mt-1">Add your first car to get started</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {myCarInventory.map((car) => (
                          <Card 
                            key={car.id}
                            className="overflow-hidden transition-all hover:scale-[1.01]"
                            style={{
                              background: isDarkMode 
                                ? `linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%)`
                                : `linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)`,
                              border: `1px solid ${isDarkMode ? '#404040' : '#e0e0e0'}`,
                              boxShadow: `0 4px 16px rgba(0, 0, 0, 0.1)`
                            }}
                          >
                            <CardContent className="p-0">
                              <div className="flex gap-4">
                                <div className="relative">
                                  <img 
                                    src={car.image} 
                                    alt={`${car.make} ${car.model}`}
                                    className="w-32 h-32 object-cover"
                                  />
                                  {/* Verification Status Badge */}
                                  {car.verificationStatus && car.verificationStatus !== "none" && (
                                    <div 
                                      className="absolute top-1 left-1 flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold"
                                      style={{
                                        backgroundColor: car.verificationStatus === "verified" ? jade : gold,
                                        color: car.verificationStatus === "verified" ? '#ffffff' : '#1a1a1a'
                                      }}
                                    >
                                      {car.verificationStatus === "verified" ? (
                                        <>
                                          <ShieldCheck className="w-3 h-3" />
                                          Verified
                                        </>
                                      ) : (
                                        <>
                                          <Clock className="w-3 h-3" />
                                          Pending
                                        </>
                                      )}
                                    </div>
                                  )}
                                </div>
                                <div className="flex-1 py-3 pr-3">
                                  <div className="flex items-start justify-between mb-2">
                                    <div>
                                      <h4 className="font-semibold text-lg">
                                        {car.year} {car.make} {car.model}
                                      </h4>
                                      <p className="text-sm text-neutral-500">{formatDistance(car.mileage)}</p>
                                    </div>
                                    <p className="font-bold" style={{ color: jade }}>{car.price}</p>
                                  </div>
                                  
                                  {/* Appraisal Values */}
                                  {car.tradeInValue && car.privateSaleValue && (
                                    <div className="mb-3 p-2 rounded-lg" style={{
                                      background: isDarkMode 
                                        ? 'rgba(0, 168, 107, 0.1)' 
                                        : 'rgba(0, 168, 107, 0.05)',
                                      border: `1px solid rgba(0, 168, 107, 0.2)`
                                    }}>
                                      <div className="flex items-center justify-between mb-1">
                                        <span className="text-xs font-medium" style={{ color: jade }}>Trade-In Value</span>
                                        <span className="text-sm font-bold" style={{ color: jade }}>{car.tradeInValue}</span>
                                      </div>
                                      <div className="flex items-center justify-between mb-1">
                                        <span className="text-xs font-medium" style={{ color: gold }}>Private Sale Value</span>
                                        <span className="text-sm font-bold" style={{ color: gold }}>{car.privateSaleValue}</span>
                                      </div>
                                      <p className="text-[10px] text-neutral-500 mt-1">
                                        Last appraised: {car.lastAppraised}
                                      </p>
                                    </div>
                                  )}
                                  
                                  {car.description && (
                                    <p className="text-xs text-neutral-400 mb-3 line-clamp-2">{car.description}</p>
                                  )}
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      onClick={() => {
                                        const updatedCar = {
                                          ...car,
                                          ...appraiseCar(car)
                                        };
                                        setMyCarInventory(myCarInventory.map(c => 
                                          c.id === car.id ? updatedCar : c
                                        ));
                                      }}
                                      className="text-xs"
                                      style={{
                                        background: isDarkMode ? '#2d2d2d' : '#f5f5f5',
                                        border: `1px solid ${gold}`,
                                        color: gold
                                      }}
                                    >
                                      <RefreshCw className="w-3 h-3 mr-1" />
                                      Refresh
                                    </Button>
                                    <Button
                                      size="sm"
                                      className="flex-1 text-xs"
                                      style={{
                                        background: isDarkMode ? '#2d2d2d' : '#f5f5f5',
                                        border: `1px solid ${jade}`,
                                        color: jade
                                      }}
                                    >
                                      <Edit className="w-3 h-3 mr-1" />
                                      Edit
                                    </Button>
                                    <Button
                                      size="sm"
                                      onClick={() => {
                                        setListingCarId(car.id);
                                        setListingData({
                                          photos: [],
                                          description: car.description || "",
                                          askingPrice: car.price?.replace(/[^0-9]/g, '') || "",
                                          contactPhone: "",
                                          contactEmail: "",
                                          location: car.location || "",
                                          condition: "Excellent",
                                          features: [],
                                          isCertified: false,
                                          hasCarfax: false,
                                          hasInspection: false,
                                          carfaxUrl: "",
                                          inspectionProvince: "",
                                          inspectionDate: ""
                                        });
                                        setShowListCarDialog(true);
                                      }}
                                      className="flex-1 text-xs"
                                      style={{
                                        background: `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`,
                                        color: '#1a1a1a',
                                        border: 'none'
                                      }}
                                    >
                                      <Tag className="w-3 h-3 mr-1" />
                                      List
                                    </Button>
                                    <Button
                                      size="sm"
                                      onClick={() => {
                                        setMyCarInventory(myCarInventory.filter(c => c.id !== car.id));
                                      }}
                                      className="text-xs"
                                      style={{
                                        background: isDarkMode ? '#2d2d2d' : '#f5f5f5',
                                        border: '1px solid #ef4444',
                                        color: '#ef4444'
                                      }}
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              </>
            ) : profileView === "signin" ? (
              <>
                <button
                  onClick={() => setProfileView("main")}
                  className="mb-4 text-neutral-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  ← Back
                </button>
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold mb-2">Sign In</h2>
                  <p className="text-neutral-400 text-sm">Welcome back! Sign in to continue</p>
                </div>

                <Card className="bg-neutral-900/50 border-neutral-800 p-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-neutral-400 mb-1 block">Email</label>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-lg bg-neutral-800/50 border border-neutral-700 text-white placeholder:text-neutral-500 focus:outline-none focus:border-jade-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-neutral-400 mb-1 block">Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full px-4 py-3 rounded-lg bg-neutral-800/50 border border-neutral-700 text-white placeholder:text-neutral-500 focus:outline-none focus:border-jade-500 transition-colors"
                      />
                    </div>
                    <Button
                      className="w-full py-6 text-lg font-semibold rounded-lg transition-all"
                      style={{ 
                        background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                        boxShadow: `0 8px 32px rgba(0, 168, 107, 0.3)`
                      }}
                    >
                      Sign In
                    </Button>
                    <button className="w-full text-sm text-neutral-400 hover:text-white transition-colors">
                      Forgot password?
                    </button>
                  </div>
                </Card>
              </>
            ) : profileView === "signup" ? (
              <>
                <button
                  onClick={() => setProfileView("main")}
                  className="mb-4 text-neutral-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  ← Back
                </button>
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold mb-2">Create Account</h2>
                  <p className="text-neutral-400 text-sm">Join Carly to start finding your perfect car</p>
                </div>

                <Card className="bg-neutral-900/50 border-neutral-800 p-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-neutral-400 mb-1 block">Full Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-lg bg-neutral-800/50 border border-neutral-700 text-white placeholder:text-neutral-500 focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-neutral-400 mb-1 block">Email</label>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-lg bg-neutral-800/50 border border-neutral-700 text-white placeholder:text-neutral-500 focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-neutral-400 mb-1 block">Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full px-4 py-3 rounded-lg bg-neutral-800/50 border border-neutral-700 text-white placeholder:text-neutral-500 focus:outline-none focus:border-gold-500 transition-colors"
                      />
                    </div>
                    <Button
                      className="w-full py-6 text-lg font-semibold rounded-lg transition-all"
                      style={{ 
                        background: `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`,
                        color: '#000',
                        boxShadow: `0 8px 32px rgba(255, 215, 0, 0.3)`
                      }}
                    >
                      Create Account
                    </Button>
                    <p className="text-xs text-neutral-500 text-center">
                      By creating an account, you agree to our Terms of Service and Privacy Policy
                    </p>
                  </div>
                </Card>
              </>
            ) : profileView === "features" ? (
              <>
                <button
                  onClick={() => setProfileView("main")}
                  className="mb-4 text-neutral-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  ← Back
                </button>
                <UpcomingFeatures isDarkMode={isDarkMode} />
              </>
            ) : profileView === "dealer-login" ? (
              <>
                <button
                  onClick={() => setProfileView("main")}
                  className="mb-4 text-neutral-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  ← Back
                </button>
                <Card 
                  className="p-8"
                  style={{
                    background: isDarkMode 
                      ? `linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%)`
                      : `linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)`,
                    border: `2px solid ${gold}`,
                    boxShadow: `0 8px 32px rgba(255, 215, 0, 0.2)`
                  }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <Building2 className="w-8 h-8" style={{ color: gold }} />
                    <h2 className="text-2xl font-bold">Dealer Portal</h2>
                  </div>
                  
                  <p className="text-neutral-400 text-sm mb-6">
                    Access your dealership dashboard to manage inventory, view analytics, and connect with buyers.
                  </p>

                  <div className="space-y-4">
                    {dealerLoginError && (
                      <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                        {dealerLoginError}
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium mb-2">Dealership Email</label>
                      <Input
                        type="email"
                        placeholder="dealer@email.com"
                        value={dealerEmail}
                        onChange={(e) => {
                          setDealerEmail(e.target.value);
                          setDealerLoginError("");
                        }}
                        className="w-full"
                        style={{
                          background: isDarkMode ? '#1a1a1a' : '#ffffff',
                          border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                          color: isDarkMode ? '#ffffff' : '#1a1a1a'
                        }}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Password</label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={dealerPassword}
                        onChange={(e) => {
                          setDealerPassword(e.target.value);
                          setDealerLoginError("");
                        }}
                        className="w-full"
                        style={{
                          background: isDarkMode ? '#1a1a1a' : '#ffffff',
                          border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                          color: isDarkMode ? '#ffffff' : '#1a1a1a'
                        }}
                      />
                    </div>

                    <Button
                      onClick={() => {
                        if (dealerEmail === "dealer@email.com" && dealerPassword === "dealer123") {
                          setProfileView("dealer-portal");
                          setDealerLoginError("");
                        } else {
                          setDealerLoginError("Invalid email or password");
                        }
                      }}
                      className="w-full py-6 text-lg font-semibold rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                      style={{ 
                        background: `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`,
                        color: '#1a1a1a',
                        boxShadow: `0 8px 32px rgba(255, 215, 0, 0.3)`
                      }}
                    >
                      Sign In to Dashboard
                    </Button>

                    <div className="flex items-center justify-between text-sm">
                      <button className="text-neutral-400 hover:text-white transition-colors">
                        Forgot password?
                      </button>
                      <button 
                        className="transition-colors"
                        style={{ color: jade }}
                      >
                        Register dealership
                      </button>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t" style={{ borderColor: isDarkMode ? '#404040' : '#d0d0d0' }}>
                    <h3 className="text-lg font-semibold mb-4">Dealer Benefits</h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <BadgeCheck className="w-5 h-5 mt-0.5" style={{ color: jade }} />
                        <div>
                          <p className="font-medium">Verified Dealer Badge</p>
                          <p className="text-sm text-neutral-400">Stand out with official verification</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <BarChart3 className="w-5 h-5 mt-0.5" style={{ color: gold }} />
                        <div>
                          <p className="font-medium">Analytics Dashboard</p>
                          <p className="text-sm text-neutral-400">Track views, likes, and engagement</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MessageCircle className="w-5 h-5 mt-0.5" style={{ color: jade }} />
                        <div>
                          <p className="font-medium">Direct Messaging</p>
                          <p className="text-sm text-neutral-400">Connect instantly with interested buyers</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </>
            ) : profileView === "dealer-portal" ? (
              <>
                <div className="flex items-center justify-between mb-6">
                  <button
                    onClick={() => {
                      setProfileView("main");
                      setDealerEmail("");
                      setDealerPassword("");
                    }}
                    className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2"
                  >
                    ← Sign Out
                  </button>
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-5 h-5" style={{ color: gold }} />
                    <span className="text-sm font-medium">Verified Dealer</span>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Welcome Header */}
                  <Card 
                    className="p-6"
                    style={{
                      background: isDarkMode 
                        ? `linear-gradient(135deg, ${gold}25 0%, ${jade}25 100%)`
                        : `linear-gradient(135deg, ${gold}20 0%, ${jade}20 100%)`,
                      border: `2px solid ${gold}`,
                      boxShadow: `0 0 30px ${gold}40, 0 0 60px ${jade}20`,
                    }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <Building2 className="w-8 h-8" style={{ color: gold, filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.6))' }} />
                      <h2 className="text-2xl font-bold text-white">Dealer Dashboard</h2>
                    </div>
                    <p className="text-white/80">Welcome back! Manage your inventory and connect with buyers.</p>
                  </Card>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <Card 
                      className="p-4"
                      style={{
                        background: isDarkMode ? '#2d2d2d' : '#ffffff',
                        border: `1px solid ${jade}`,
                        boxShadow: `0 0 20px ${jade}30`,
                      }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <Car className="w-5 h-5" style={{ color: jade, filter: 'drop-shadow(0 0 6px rgba(0, 168, 107, 0.6))' }} />
                        <span className="text-sm text-white/70">Active Listings</span>
                      </div>
                      <p className="text-3xl font-bold text-white">24</p>
                    </Card>

                    <Card 
                      className="p-4"
                      style={{
                        background: isDarkMode ? '#2d2d2d' : '#ffffff',
                        border: `1px solid ${gold}`,
                        boxShadow: `0 0 20px ${gold}30`,
                      }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <Heart className="w-5 h-5" style={{ color: gold, filter: 'drop-shadow(0 0 6px rgba(255, 215, 0, 0.6))' }} />
                        <span className="text-sm text-white/70">Total Likes</span>
                      </div>
                      <p className="text-3xl font-bold text-white">342</p>
                    </Card>

                    <Card 
                      className="p-4"
                      style={{
                        background: isDarkMode ? '#2d2d2d' : '#ffffff',
                        border: `1px solid ${jade}`,
                        boxShadow: `0 0 20px ${jade}30`,
                      }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <MessageCircle className="w-5 h-5" style={{ color: jade, filter: 'drop-shadow(0 0 6px rgba(0, 168, 107, 0.6))' }} />
                        <span className="text-sm text-white/70">Messages</span>
                      </div>
                      <p className="text-3xl font-bold text-white">18</p>
                    </Card>

                    <Card 
                      className="p-4"
                      style={{
                        background: isDarkMode ? '#2d2d2d' : '#ffffff',
                        border: `1px solid ${gold}`,
                        boxShadow: `0 0 20px ${gold}30`,
                      }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <BarChart3 className="w-5 h-5" style={{ color: gold, filter: 'drop-shadow(0 0 6px rgba(255, 215, 0, 0.6))' }} />
                        <span className="text-sm text-white/70">Views Today</span>
                      </div>
                      <p className="text-3xl font-bold text-white">156</p>
                    </Card>
                  </div>

                  {/* Quick Actions */}
                  <Card 
                    className="p-6"
                    style={{
                      background: isDarkMode ? '#2d2d2d' : '#ffffff',
                      border: `1px solid ${gold}`,
                      boxShadow: `0 0 25px ${gold}25`,
                    }}
                  >
                    <h3 className="text-lg font-semibold mb-4 text-white">Quick Actions</h3>
                    <div className="space-y-3">
                      <Button
                        className="w-full justify-start py-6 text-left"
                        style={{
                          background: isDarkMode ? '#1a1a1a' : '#f5f5f5',
                          border: `2px solid ${jade}`,
                          color: '#ffffff',
                          boxShadow: `0 0 15px ${jade}30`,
                        }}
                      >
                        <Plus className="w-5 h-5 mr-3" style={{ color: jade, filter: 'drop-shadow(0 0 4px rgba(0, 168, 107, 0.6))' }} />
                        Add New Vehicle
                      </Button>

                      <Button
                        className="w-full justify-start py-6 text-left"
                        style={{
                          background: isDarkMode ? '#1a1a1a' : '#f5f5f5',
                          border: `2px solid ${gold}`,
                          color: '#ffffff',
                          boxShadow: `0 0 15px ${gold}30`,
                        }}
                      >
                        <BarChart3 className="w-5 h-5 mr-3" style={{ color: gold, filter: 'drop-shadow(0 0 4px rgba(255, 215, 0, 0.6))' }} />
                        View Analytics
                      </Button>

                      <Button
                        className="w-full justify-start py-6 text-left"
                        style={{
                          background: isDarkMode ? '#1a1a1a' : '#f5f5f5',
                          border: `2px solid ${jade}`,
                          color: '#ffffff',
                          boxShadow: `0 0 15px ${jade}30`,
                        }}
                      >
                        <MessageCircle className="w-5 h-5 mr-3" style={{ color: jade, filter: 'drop-shadow(0 0 4px rgba(0, 168, 107, 0.6))' }} />
                        Respond to Messages
                      </Button>

                      <Button
                        onClick={() => {
                          setSelectedDealer({
                            name: "Your Dealership",
                            phone: "(555) 123-4567",
                            email: "dealer@email.com",
                            rating: 4.8,
                            reviewCount: 127,
                            location: "123 Main St, Ottawa, ON",
                            verified: true,
                            totalListings: 24,
                          });
                          setShowDealerInventoryManagement(true); // Dealer portal - show inventory management
                          setDealerProfileOpen(true);
                        }}
                        className="w-full justify-start py-6 text-left"
                        style={{
                          background: isDarkMode ? '#1a1a1a' : '#f5f5f5',
                          border: `2px solid ${gold}`,
                          color: '#ffffff',
                          boxShadow: `0 0 15px ${gold}30`,
                        }}
                      >
                        <Upload className="w-5 h-5 mr-3" style={{ color: gold, filter: 'drop-shadow(0 0 4px rgba(255, 215, 0, 0.6))' }} />
                        Manage Inventory
                      </Button>

                      <Button
                        onClick={() => setShowAddSalesperson(true)}
                        className="w-full justify-start py-6 text-left"
                        style={{
                          background: isDarkMode ? '#1a1a1a' : '#f5f5f5',
                          border: `2px solid ${gold}`,
                          color: '#ffffff',
                          boxShadow: `0 0 15px ${gold}30`,
                        }}
                      >
                        <UserPlus className="w-5 h-5 mr-3" style={{ color: gold, filter: 'drop-shadow(0 0 4px rgba(255, 215, 0, 0.6))' }} />
                        Add Salespeople
                      </Button>
                    </div>
                  </Card>

                  {/* Recent Activity */}
                  <Card 
                    className="p-6"
                    style={{
                      background: isDarkMode ? '#2d2d2d' : '#ffffff',
                      border: `1px solid ${jade}`,
                      boxShadow: `0 0 25px ${jade}25`,
                    }}
                  >
                    <h3 className="text-lg font-semibold mb-4 text-white">Recent Activity</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3 pb-3 border-b" style={{ borderColor: isDarkMode ? '#505050' : '#d0d0d0' }}>
                        <Heart className="w-5 h-5 mt-1" style={{ color: gold, filter: 'drop-shadow(0 0 4px rgba(255, 215, 0, 0.5))' }} />
                        <div className="flex-1">
                          <p className="font-medium text-white">2024 Tesla Model 3 received 5 new likes</p>
                          <p className="text-sm text-white/60">2 hours ago</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 pb-3 border-b" style={{ borderColor: isDarkMode ? '#505050' : '#d0d0d0' }}>
                        <MessageCircle className="w-5 h-5 mt-1" style={{ color: jade, filter: 'drop-shadow(0 0 4px rgba(0, 168, 107, 0.5))' }} />
                        <div className="flex-1">
                          <p className="font-medium text-white">New message about 2023 BMW X5</p>
                          <p className="text-sm text-white/60">4 hours ago</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Car className="w-5 h-5 mt-1" style={{ color: gold, filter: 'drop-shadow(0 0 4px rgba(255, 215, 0, 0.5))' }} />
                        <div className="flex-1">
                          <p className="font-medium text-white">2022 Audi A4 listing viewed 23 times</p>
                          <p className="text-sm text-white/60">Yesterday</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Add Salesperson Dialog */}
                <Dialog open={showAddSalesperson} onOpenChange={setShowAddSalesperson}>
                  <DialogContent
                    className="sm:max-w-md"
                    style={{
                      background: isDarkMode ? '#2d2d2d' : '#ffffff',
                      border: `2px solid ${gold}`,
                      color: isDarkMode ? '#ffffff' : '#1a1a1a'
                    }}
                  >
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <UserPlus className="w-6 h-6" style={{ color: gold }} />
                        Add Salesperson
                      </DialogTitle>
                      <DialogDescription style={{ color: isDarkMode ? '#a0a0a0' : '#666666' }}>
                        Invite a team member to join your dealership. They'll receive an email to set up their account.
                      </DialogDescription>
                    </DialogHeader>

                    {emailSent ? (
                      <div className="py-6 text-center">
                        <div 
                          className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                          style={{ background: `${jade}20`, border: `2px solid ${jade}` }}
                        >
                          <Mail className="w-8 h-8" style={{ color: jade }} />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Invitation Sent!</h3>
                        <p className="text-sm text-neutral-400 mb-4">
                          An email has been sent to <strong>{salespersonEmail}</strong> with instructions to set up their salesperson account.
                        </p>
                        <Button
                          onClick={() => {
                            setShowAddSalesperson(false);
                            setEmailSent(false);
                            setSalespersonEmail("");
                          }}
                          className="w-full py-3"
                          style={{
                            background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                            color: '#ffffff'
                          }}
                        >
                          Done
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">
                            Salesperson Email
                          </label>
                          <Input
                            type="email"
                            placeholder="salesperson@dealership.com"
                            value={salespersonEmail}
                            onChange={(e) => setSalespersonEmail(e.target.value)}
                            className="w-full"
                            style={{
                              background: isDarkMode ? '#1a1a1a' : '#ffffff',
                              border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                              color: isDarkMode ? '#ffffff' : '#1a1a1a'
                            }}
                          />
                          <p className="text-xs text-neutral-400 mt-2">
                            Must be a valid dealership email address
                          </p>
                        </div>

                        <div className="flex gap-3">
                          <Button
                            onClick={() => {
                              setShowAddSalesperson(false);
                              setSalespersonEmail("");
                            }}
                            variant="outline"
                            className="flex-1"
                            style={{
                              background: 'transparent',
                              border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                              color: isDarkMode ? '#ffffff' : '#1a1a1a'
                            }}
                          >
                            Cancel
                          </Button>
                          <Button
                            onClick={() => {
                              if (salespersonEmail && salespersonEmail.includes('@')) {
                                setEmailSent(true);
                              }
                            }}
                            disabled={!salespersonEmail || !salespersonEmail.includes('@')}
                            className="flex-1"
                            style={{
                              background: salespersonEmail && salespersonEmail.includes('@')
                                ? `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`
                                : isDarkMode ? '#404040' : '#d0d0d0',
                              color: salespersonEmail && salespersonEmail.includes('@') ? '#1a1a1a' : '#666666',
                              opacity: salespersonEmail && salespersonEmail.includes('@') ? 1 : 0.5
                            }}
                          >
                            Send Invitation
                          </Button>
                        </div>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              </>
            ) : null}
          </motion.div>
        ) : activeTab === "map" ? (
          <motion.div 
            key="map"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full h-full"
          >
          <MapView
            cars={filteredCars}
            isDarkMode={isDarkMode}
            onCarClick={(car) => {
              setExpandedCar(car);
              setExpandedCarImageIndex(0);
            }}
            onViewList={() => setActiveTab("explore")}
          />
          </motion.div>
        ) : activeTab === "forum" ? (
          <motion.div 
            key="forum"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`w-full h-full overflow-y-auto ${isDesktop ? 'px-8 py-6' : 'px-4 py-4'}`}
          >
            <div className={`${isDesktop ? 'max-w-5xl mx-auto' : 'w-full'}`}>
              {/* Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b" style={{ borderColor: isDarkMode ? '#404040' : '#d0d0d0' }}>
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${jade}20 0%, ${jade}40 100%)`,
                      border: `2px solid ${jade}`,
                    }}>
                    <MessageSquare className="w-5 h-5" style={{ color: jade }} />
                  </div>
                  <h2 className={`${isDesktop ? 'text-3xl' : 'text-2xl'} font-bold tracking-tight`}>Community Forum</h2>
                </div>
                <Button
                  onClick={() => setShowNewPostForm(true)}
                  className={`${isDesktop ? 'px-6 py-3' : 'px-4 py-2'}`}
                  style={{
                    background: `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`,
                    border: `2px solid ${gold}`,
                    color: '#1a1a1a',
                    boxShadow: `0 4px 16px rgba(255, 215, 0, 0.3)`
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Post
                </Button>
              </div>

              {/* Filter Tabs */}
              <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'} gap-2 mb-6`}>
                <Button
                  onClick={() => setForumFilter("all")}
                  className={`${isDesktop ? 'px-6 py-3' : 'px-4 py-2'}`}
                  style={{
                    background: forumFilter === "all" 
                      ? `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`
                      : isDarkMode ? '#2d2d2d' : '#f5f5f5',
                    color: forumFilter === "all" ? '#fff' : isDarkMode ? '#ffffff' : '#1a1a1a',
                    border: `2px solid ${forumFilter === "all" ? jade : isDarkMode ? '#404040' : '#d0d0d0'}`
                  }}
                >
                  All Posts
                </Button>
                <Button
                  onClick={() => setForumFilter("suggestion")}
                  className={`${isDesktop ? 'px-6 py-3' : 'px-4 py-2'}`}
                  style={{
                    background: forumFilter === "suggestion" 
                      ? `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`
                      : isDarkMode ? '#2d2d2d' : '#f5f5f5',
                    color: forumFilter === "suggestion" ? '#fff' : isDarkMode ? '#ffffff' : '#1a1a1a',
                    border: `2px solid ${forumFilter === "suggestion" ? jade : isDarkMode ? '#404040' : '#d0d0d0'}`
                  }}
                >
                  💡 Suggestions
                </Button>
                <Button
                  onClick={() => setForumFilter("issue")}
                  className={`${isDesktop ? 'px-6 py-3' : 'px-4 py-2'}`}
                  style={{
                    background: forumFilter === "issue" 
                      ? `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`
                      : isDarkMode ? '#2d2d2d' : '#f5f5f5',
                    color: forumFilter === "issue" ? '#fff' : isDarkMode ? '#ffffff' : '#1a1a1a',
                    border: `2px solid ${forumFilter === "issue" ? jade : isDarkMode ? '#404040' : '#d0d0d0'}`
                  }}
                >
                  🐛 Issues
                </Button>
              </div>

              {/* New Post Form */}
              {showNewPostForm && (
                <div className={`mb-6 ${isDesktop ? 'p-6' : 'p-4'} rounded-lg`} style={{ backgroundColor: isDarkMode ? '#2d2d2d' : '#f5f5f5', border: `2px solid ${jade}` }}>
                  <h3 className={`${isDesktop ? 'text-xl' : 'text-lg'} font-semibold mb-4`}>Create New Post</h3>
                  
                  {/* Post Type Selection */}
                  <div className="flex gap-2 mb-4">
                    <Button
                      onClick={() => setNewPostType("suggestion")}
                      className="flex-1 py-3"
                      style={{
                        background: newPostType === "suggestion" 
                          ? `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`
                          : isDarkMode ? '#1a1a1a' : '#ffffff',
                        color: newPostType === "suggestion" ? '#fff' : isDarkMode ? '#ffffff' : '#1a1a1a',
                        border: `2px solid ${newPostType === "suggestion" ? jade : isDarkMode ? '#404040' : '#d0d0d0'}`
                      }}
                    >
                      💡 Suggestion
                    </Button>
                    <Button
                      onClick={() => setNewPostType("issue")}
                      className="flex-1 py-3"
                      style={{
                        background: newPostType === "issue" 
                          ? `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`
                          : isDarkMode ? '#1a1a1a' : '#ffffff',
                        color: newPostType === "issue" ? '#1a1a1a' : isDarkMode ? '#ffffff' : '#1a1a1a',
                        border: `2px solid ${newPostType === "issue" ? gold : isDarkMode ? '#404040' : '#d0d0d0'}`
                      }}
                    >
                      🐛 Issue
                    </Button>
                  </div>

                  {/* Title Input */}
                  <input
                    type="text"
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    placeholder="Post title..."
                    className={`w-full ${isDesktop ? 'px-5 py-4' : 'px-4 py-3'} rounded-lg mb-4`}
                    style={{
                      backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
                      border: `2px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                      color: isDarkMode ? '#ffffff' : '#1a1a1a'
                    }}
                  />

                  {/* Description Input */}
                  <textarea
                    value={newPostText}
                    onChange={(e) => setNewPostText(e.target.value)}
                    placeholder="Describe your suggestion or issue..."
                    rows={isDesktop ? 6 : 4}
                    className={`w-full ${isDesktop ? 'px-5 py-4' : 'px-4 py-3'} rounded-lg mb-4 resize-none`}
                    style={{
                      backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
                      border: `2px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                      color: isDarkMode ? '#ffffff' : '#1a1a1a'
                    }}
                  />

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button
                      onClick={() => {
                        setShowNewPostForm(false);
                        setNewPostTitle("");
                        setNewPostText("");
                      }}
                      className={`flex-1 ${isDesktop ? 'py-3' : 'py-2'}`}
                      style={{
                        background: isDarkMode ? '#404040' : '#e5e5e5',
                        border: 'none',
                        color: isDarkMode ? '#ffffff' : '#1a1a1a'
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={() => {
                        if (!newPostTitle.trim() || !newPostText.trim()) {
                          alert("Please fill in both title and description");
                          return;
                        }
                        
                        const newPost = {
                          id: forumPosts.length + 1,
                          type: newPostType,
                          title: newPostTitle,
                          description: newPostText,
                          author: "You",
                          upvotes: 0,
                          hasUpvoted: false,
                          timestamp: new Date(),
                          comments: 0
                        };
                        
                        setForumPosts([newPost, ...forumPosts]);
                        setShowNewPostForm(false);
                        setNewPostTitle("");
                        setNewPostText("");
                      }}
                      disabled={!newPostTitle.trim() || !newPostText.trim()}
                      className={`flex-1 ${isDesktop ? 'py-3' : 'py-2'}`}
                      style={{
                        background: (newPostTitle.trim() && newPostText.trim())
                          ? `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`
                          : isDarkMode ? '#2d2d2d' : '#e5e5e5',
                        color: (newPostTitle.trim() && newPostText.trim()) ? '#fff' : '#888888',
                        border: 'none',
                        boxShadow: (newPostTitle.trim() && newPostText.trim()) ? `0 4px 16px rgba(0, 168, 107, 0.3)` : 'none'
                      }}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Post
                    </Button>
                  </div>
                </div>
              )}

              {/* Forum Posts List */}
              <div className={`space-y-4 ${isMobile ? 'pb-20' : 'pb-8'}`}>
                {forumPosts
                  .filter(post => forumFilter === "all" || post.type === forumFilter)
                  .sort((a, b) => b.upvotes - a.upvotes)
                  .map(post => (
                    <div
                      key={post.id}
                      className={`${isDesktop ? 'p-6' : 'p-4'} rounded-lg transition-all hover:scale-[1.01]`}
                      style={{
                        backgroundColor: isDarkMode ? '#2d2d2d' : '#f5f5f5',
                        border: `2px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`
                      }}
                    >
                      <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'} gap-4`}>
                        {/* Upvote Section */}
                        <div className={`flex ${isMobile ? 'flex-row' : 'flex-col'} items-center gap-2`}>
                          <Button
                            onClick={() => {
                              setForumPosts(forumPosts.map(p => 
                                p.id === post.id 
                                  ? { ...p, upvotes: p.hasUpvoted ? p.upvotes - 1 : p.upvotes + 1, hasUpvoted: !p.hasUpvoted }
                                  : p
                              ));
                            }}
                            className="p-2 rounded-lg transition-all"
                            style={{
                              backgroundColor: post.hasUpvoted 
                                ? jade 
                                : isDarkMode ? '#1a1a1a' : '#ffffff',
                              border: `2px solid ${post.hasUpvoted ? jade : isDarkMode ? '#404040' : '#d0d0d0'}`,
                              color: post.hasUpvoted ? '#fff' : isDarkMode ? '#ffffff' : '#1a1a1a'
                            }}
                          >
                            <ChevronUp className="w-5 h-5" />
                          </Button>
                          <span className={`font-bold ${isDesktop ? 'text-xl' : 'text-lg'}`} style={{ color: post.hasUpvoted ? jade : 'inherit' }}>
                            {post.upvotes}
                          </span>
                        </div>

                        {/* Post Content */}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`${isDesktop ? 'text-2xl' : 'text-lg'}`}>
                              {post.type === "suggestion" ? "💡" : "🐛"}
                            </span>
                            <h3 className={`font-semibold ${isDesktop ? 'text-xl' : 'text-lg'}`}>{post.title}</h3>
                          </div>
                          <p className={`${isDesktop ? 'text-base' : 'text-sm'} opacity-80 mb-3`}>{post.description}</p>
                          <div className={`flex items-center gap-4 ${isDesktop ? 'text-sm' : 'text-xs'} opacity-60`}>
                            <span>by {post.author}</span>
                            <span>•</span>
                            <span>{Math.floor((Date.now() - post.timestamp.getTime()) / (1000 * 60 * 60 * 24))} days ago</span>
                            <span>•</span>
                            <span>{post.comments} comments</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </motion.div>
        ) : null}
        </AnimatePresence>
      </div>

      {/* Desktop Sidebar Navigation */}
      {isDesktop && (
        <div className="fixed left-0 top-0 bottom-0 w-64 z-40 backdrop-blur-xl flex flex-col" style={{
          background: isDarkMode 
            ? 'linear-gradient(180deg, rgba(10, 10, 10, 0.98) 0%, rgba(15, 15, 15, 0.95) 100%)'
            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 249, 250, 0.95) 100%)',
          borderRight: `1px solid ${isDarkMode ? 'rgba(0, 168, 107, 0.15)' : 'rgba(0, 168, 107, 0.1)'}`
        }}>
          <div className="p-6 pb-8">
            <div className="flex items-center gap-3 mb-2">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${jade}20 0%, ${jade}40 100%)`,
                  border: `2px solid ${jade}`,
                }}>
                <CarlyLogo size={20} />
              </div>
              <span className="text-2xl font-bold tracking-tight" style={{ color: jade }}>Carly</span>
            </div>
            <p className="text-xs ml-1" style={{ color: isDarkMode ? '#666' : '#999' }}>Find your perfect ride</p>
          </div>
          
          <nav className="flex-1 px-4 space-y-1.5">
            <motion.button
              onClick={() => setActiveTab("explore")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === "explore"
                  ? "text-white shadow-lg"
                  : "hover:bg-opacity-50"
              }`}
              style={{
                background: activeTab === "explore" 
                  ? `linear-gradient(135deg, ${jade}90 0%, ${jade} 100%)`
                  : isDarkMode ? 'transparent' : 'transparent',
                color: activeTab === "explore" ? '#fff' : isDarkMode ? '#999' : '#666',
                boxShadow: activeTab === "explore" ? `0 0 20px ${jade}60, 0 0 40px ${jade}30` : undefined
              }}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <HomeIcon
                className="w-5 h-5"
                style={{ 
                  color: activeTab === "explore" ? '#fff' : jade
                }}
              />
              <span className="font-semibold">Explore</span>
            </motion.button>

            <motion.button
              onClick={() => setActiveTab("matches")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative ${
                activeTab === "matches"
                  ? "text-white shadow-lg"
                  : "hover:bg-opacity-50"
              }`}
              style={{
                background: activeTab === "matches" 
                  ? `linear-gradient(135deg, ${jade}90 0%, ${jade} 100%)`
                  : isDarkMode ? 'transparent' : 'transparent',
                color: activeTab === "matches" ? '#fff' : isDarkMode ? '#999' : '#666',
                boxShadow: activeTab === "matches" ? `0 0 20px ${jade}60, 0 0 40px ${jade}30` : undefined
              }}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <Heart
                className="w-5 h-5"
                fill={activeTab === "matches" ? "#fff" : "none"}
                style={{ 
                  color: activeTab === "matches" ? '#fff' : jade
                }}
              />
              <span className="font-semibold">Liked Cars</span>
              {likedCars.length > 0 && (
                <span
                  className="ml-auto w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center"
                  style={{ 
                    backgroundColor: activeTab === "matches" ? 'rgba(255, 255, 255, 0.25)' : `${jade}20`,
                    color: activeTab === "matches" ? '#fff' : jade,
                    border: activeTab === "matches" ? '1px solid rgba(255, 255, 255, 0.3)' : `1px solid ${jade}40`
                  }}
                >
                  {likedCars.length}
                </span>
              )}
            </motion.button>

            <motion.button
              onClick={() => setActiveTab("forum")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === "forum"
                  ? "text-white shadow-lg"
                  : "hover:bg-opacity-50"
              }`}
              style={{
                background: activeTab === "forum" 
                  ? `linear-gradient(135deg, ${jade}90 0%, ${jade} 100%)`
                  : isDarkMode ? 'transparent' : 'transparent',
                color: activeTab === "forum" ? '#fff' : isDarkMode ? '#999' : '#666',
                boxShadow: activeTab === "forum" ? `0 0 20px ${jade}60, 0 0 40px ${jade}30` : undefined
              }}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <MessageSquare
                className="w-5 h-5"
                style={{ 
                  color: activeTab === "forum" ? '#fff' : jade
                }}
              />
              <span className="font-semibold">Forum</span>
            </motion.button>

            <motion.button
              onClick={() => setActiveTab("map")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === "map"
                  ? "text-white shadow-lg"
                  : "hover:bg-opacity-50"
              }`}
              style={{
                background: activeTab === "map" 
                  ? `linear-gradient(135deg, ${jade}90 0%, ${jade} 100%)`
                  : isDarkMode ? 'transparent' : 'transparent',
                color: activeTab === "map" ? '#fff' : isDarkMode ? '#999' : '#666',
                boxShadow: activeTab === "map" ? `0 0 20px ${jade}60, 0 0 40px ${jade}30` : undefined
              }}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <Map
                className="w-5 h-5"
                style={{ 
                  color: activeTab === "map" ? '#fff' : jade
                }}
              />
              <span className="font-semibold">Map View</span>
            </motion.button>
          </nav>

          <div className="p-4 pt-2">
            <div className="h-px mb-4" style={{ 
              background: `linear-gradient(90deg, transparent 0%, ${jade}30 50%, transparent 100%)`
            }} />
            <motion.button
              onClick={() => setActiveTab("profile")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === "profile"
                  ? "text-white shadow-lg"
                  : "hover:bg-opacity-50"
              }`}
              style={{
                background: activeTab === "profile" 
                  ? `linear-gradient(135deg, ${jade}90 0%, ${jade} 100%)`
                  : isDarkMode 
                    ? 'rgba(255, 255, 255, 0.05)'
                    : 'rgba(0, 0, 0, 0.03)',
                color: activeTab === "profile" ? '#fff' : isDarkMode ? '#999' : '#666',
                border: activeTab === "profile" 
                  ? 'none'
                  : `1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'}`
              }}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <User
                className="w-5 h-5"
                style={{ 
                  color: activeTab === "profile" ? '#fff' : jade
                }}
              />
              <span className="font-semibold">Profile</span>
            </motion.button>
          </div>
        </div>
      )}

      {/* Mobile Bottom Tab Navigation */}
      {isMobile && (
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-neutral-900/95 backdrop-blur-lg border-t border-neutral-800">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-around">
          <button
            onClick={() => setActiveTab("explore")}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
              activeTab === "explore"
                ? "text-white"
                : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            <HomeIcon
              className="w-6 h-6"
              style={{ 
                color: activeTab === "explore" ? jade : undefined,
                filter: activeTab === "explore" ? `drop-shadow(0 0 8px ${jade}) drop-shadow(0 0 12px ${jade})` : undefined
              }}
            />
            <span className="text-xs font-medium">Explore</span>
          </button>

          <button
            onClick={() => setActiveTab("matches")}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all relative ${
              activeTab === "matches"
                ? "text-white"
                : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            <Heart
              className="w-6 h-6"
              fill={activeTab === "matches" ? jade : "none"}
              style={{ 
                color: activeTab === "matches" ? jade : undefined,
                filter: activeTab === "matches" ? `drop-shadow(0 0 8px ${jade}) drop-shadow(0 0 12px ${jade})` : undefined
              }}
            />
            <span className="text-xs font-medium">Liked</span>
            {likedCars.length > 0 && (
              <span
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center"
                style={{ backgroundColor: jade, color: "#000" }}
              >
                {likedCars.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("forum")}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all relative ${
              activeTab === "forum"
                ? "text-white"
                : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            <MessageSquare
              className="w-6 h-6"
              style={{ 
                color: activeTab === "forum" ? jade : undefined,
                filter: activeTab === "forum" ? `drop-shadow(0 0 8px ${jade}) drop-shadow(0 0 12px ${jade})` : undefined
              }}
            />
            <span className="text-xs font-medium">Forum</span>
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
              activeTab === "profile"
                ? "text-white"
                : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            <User
              className="w-6 h-6"
              style={{ 
                color: activeTab === "profile" ? jade : undefined,
                filter: activeTab === "profile" ? `drop-shadow(0 0 8px ${jade}) drop-shadow(0 0 12px ${jade})` : undefined
              }}
            />
            <span className="text-xs font-medium">Profile</span>
          </button>

          <button
            onClick={() => setActiveTab("map")}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
              activeTab === "map"
                ? "text-white"
                : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            <Map
              className="w-6 h-6"
              style={{ 
                color: activeTab === "map" ? jade : undefined,
                filter: activeTab === "map" ? `drop-shadow(0 0 8px ${jade}) drop-shadow(0 0 12px ${jade})` : undefined
              }}
            />
            <span className="text-xs font-medium">Map</span>
          </button>
        </div>
      </div>
      )}

      {/* Expanded Car Detail Modal */}
      {expandedCar && (
        <div 
          className="fixed inset-0 z-50 backdrop-blur-sm flex items-center justify-center p-4"
          style={{
            backgroundColor: isDarkMode ? 'rgba(0, 0, 0, 0.8)' : 'rgba(0, 0, 0, 0.4)'
          }}
          onClick={() => setExpandedCar(null)}
        >
          <div 
            className="rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto transition-colors duration-300"
            style={{
              backgroundColor: isDarkMode ? '#171717' : '#ffffff',
              color: isDarkMode ? '#ffffff' : '#1a1a1a'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <div className="relative h-64 sm:h-80">
              <img
                src={(expandedCar.images || [expandedCar.image])[expandedCarImageIndex]}
                alt={`${expandedCar.make} ${expandedCar.model}`}
                className="w-full h-full object-cover rounded-t-2xl"
              />
              
              {/* Gallery Navigation for Expanded Modal */}
              {(expandedCar.images || [expandedCar.image]).length > 1 && (
                <>
                  {/* Left Arrow */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedCarImageIndex((prev) => 
                        prev === 0 ? (expandedCar.images || [expandedCar.image]).length - 1 : prev - 1
                      );
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                    style={{
                      backgroundColor: 'rgba(0, 0, 0, 0.6)',
                      border: `2px solid ${jade}`,
                      filter: 'drop-shadow(0 0 12px rgba(0, 168, 107, 0.8)) drop-shadow(0 0 24px rgba(0, 168, 107, 0.4))'
                    }}
                  >
                    <ChevronLeft className="w-6 h-6" style={{ color: jade }} />
                  </button>

                  {/* Right Arrow */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedCarImageIndex((prev) => 
                        prev === (expandedCar.images || [expandedCar.image]).length - 1 ? 0 : prev + 1
                      );
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                    style={{
                      backgroundColor: 'rgba(0, 0, 0, 0.6)',
                      border: `2px solid ${gold}`,
                      filter: 'drop-shadow(0 0 12px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 24px rgba(255, 215, 0, 0.4))'
                    }}
                  >
                    <ChevronRight className="w-6 h-6" style={{ color: gold }} />
                  </button>

                  {/* Image Indicators */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                    {(expandedCar.images || [expandedCar.image]).map((_, index) => (
                      <button
                        key={index}
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedCarImageIndex(index);
                        }}
                        className="w-2 h-2 rounded-full transition-all"
                        style={{
                          backgroundColor: index === expandedCarImageIndex ? jade : 'rgba(255, 255, 255, 0.5)',
                          width: index === expandedCarImageIndex ? '24px' : '8px',
                        }}
                      />
                    ))}
                  </div>
                </>
              )}
              
              <button
                onClick={() => setExpandedCar(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-colors"
                style={{
                  backgroundColor: isDarkMode ? 'rgba(0, 0, 0, 0.5)' : 'rgba(255, 255, 255, 0.8)',
                  color: isDarkMode ? '#ffffff' : '#1a1a1a'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = isDarkMode ? 'rgba(0, 0, 0, 0.7)' : 'rgba(255, 255, 255, 0.95)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = isDarkMode ? 'rgba(0, 0, 0, 0.5)' : 'rgba(255, 255, 255, 0.8)'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Title & Price */}
              <div>
                <h2 className="text-3xl font-bold mb-2">
                  {expandedCar.year} {expandedCar.make} {expandedCar.model}
                </h2>
                <p className="text-3xl font-bold" style={{ color: gold }}>
                  {expandedCar.price}
                </p>
              </div>

              {/* Key Info */}
              <div className="grid grid-cols-2 gap-4">
                <div 
                  className="rounded-lg p-4"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
                  }}
                >
                  <p 
                    className="text-sm mb-1"
                    style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}
                  >
                    Mileage
                  </p>
                  <p className="text-xl font-semibold">{formatDistance(expandedCar.mileage)}</p>
                </div>
                <div 
                  className="rounded-lg p-4"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
                  }}
                >
                  <p 
                    className="text-sm mb-1"
                    style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}
                  >
                    Location
                  </p>
                  <p className="text-xl font-semibold">{expandedCar.location}</p>
                </div>
              </div>

              {/* Pricing Analysis */}
              <PricingScore 
                carId={expandedCar.id}
                price={expandedCar.price}
                make={expandedCar.make}
                model={expandedCar.model}
                year={expandedCar.year}
                compact={false}
              />

              {/* Carfax Button */}
              <CarfaxButton 
                vin={expandedCar.vin}
                carfaxUrl={expandedCar.carfaxUrl}
                compact={false}
              />

              {/* Specs */}
              <div>
                <h3 className="text-xl font-semibold mb-3">Key Specifications</h3>
                <div className="flex flex-wrap gap-2">
                  {expandedCar.specs.map((spec, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 rounded-full text-sm"
                      style={{
                        backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
                      }}
                    >
                      {spec.includes('mi range') ? spec.replace(/(\d+)\s*mi range/, (match, miles) => {
                        if (useKilometers) {
                          const km = Math.round(parseFloat(miles) * 1.60934);
                          return `${km} km range`;
                        }
                        return match;
                      }) : spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* VIN & Stock Number */}
              <div 
                className="pt-6"
                style={{
                  borderTopColor: isDarkMode ? '#262626' : '#e5e7eb',
                  borderTopWidth: '1px',
                  borderTopStyle: 'solid'
                }}
              >
                <h3 className="text-xl font-semibold mb-3">Vehicle Details</h3>
                <div 
                  className="rounded-lg p-4 space-y-2"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
                  }}
                >
                  <div className="flex justify-between items-center">
                    <span style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>VIN</span>
                    <span className="font-mono font-semibold">{expandedCar.vin}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Stock #</span>
                    <span className="font-semibold">{expandedCar.stockNumber}</span>
                  </div>
                </div>
              </div>

              {/* Dealer Info */}
              <div 
                className="pt-6"
                style={{
                  borderTopColor: isDarkMode ? '#262626' : '#e5e7eb',
                  borderTopWidth: '1px',
                  borderTopStyle: 'solid'
                }}
              >
                <h3 className="text-xl font-semibold mb-3">Dealer Information</h3>
                <div 
                  className="rounded-lg p-4 space-y-2"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
                  }}
                >
                  <p className="font-semibold text-lg">{expandedCar.dealer.name}</p>
                  <p style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>{expandedCar.dealer.phone}</p>
                  <p style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>{expandedCar.dealer.email}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <div className="flex gap-3">
                  <Button
                    onClick={() => {
                      const preWrittenMessage = `Hi! Is the ${expandedCar.year} ${expandedCar.make} ${expandedCar.model} still available?`;
                      setChatMessage(preWrittenMessage);
                      setShowChatPopup(true);
                    }}
                    className="flex-1 py-6 text-lg font-semibold rounded-lg transition-all"
                    style={{ 
                      background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                      boxShadow: `0 8px 32px rgba(0, 168, 107, 0.3)`,
                      color: '#fff'
                    }}
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Chat with Seller
                  </Button>
                  <Button
                    onClick={() => setShowScheduler(true)}
                    className="flex-1 py-6 text-lg font-semibold rounded-lg transition-all"
                    style={{ 
                      background: `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`,
                      boxShadow: `0 8px 32px rgba(255, 215, 0, 0.3)`,
                      color: '#000'
                    }}
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Test Drive
                  </Button>
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() => {
                      handlePass();
                      setExpandedCar(null);
                    }}
                    className="flex-1 py-4 text-base font-semibold rounded-lg transition-all"
                    style={{ 
                      backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)',
                      color: isDarkMode ? '#ffffff' : '#1a1a1a',
                      border: `1px solid ${isDarkMode ? '#404040' : '#d1d5db'}`
                    }}
                  >
                    <X className="w-5 h-5 mr-2" />
                    Pass
                  </Button>
                  <Button
                    onClick={() => {
                      handleLike();
                      setExpandedCar(null);
                    }}
                    className="flex-1 py-4 text-base font-semibold rounded-lg transition-all"
                    style={{ 
                      backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)',
                      color: isDarkMode ? '#ffffff' : '#1a1a1a',
                      border: `1px solid ${isDarkMode ? '#404040' : '#d1d5db'}`
                    }}
                  >
                    <Heart className="w-5 h-5 mr-2" />
                    Like
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Popup */}
          {showChatPopup && expandedCar && (
            <div 
              className="absolute inset-0 z-10 backdrop-blur-sm flex items-end justify-center p-4"
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.5)'
              }}
              onClick={() => setShowChatPopup(false)}
            >
              <div 
                className="rounded-2xl w-full max-w-lg transition-colors duration-300 mb-4"
                style={{
                  backgroundColor: isDarkMode ? '#171717' : '#ffffff',
                  color: isDarkMode ? '#ffffff' : '#1a1a1a'
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold">Message Seller</h3>
                    <button
                      onClick={() => setShowChatPopup(false)}
                      className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                      style={{
                        backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)',
                        color: isDarkMode ? '#ffffff' : '#1a1a1a'
                      }}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div 
                    className="rounded-lg p-3"
                    style={{
                      backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
                    }}
                  >
                    <p className="text-sm font-semibold mb-1">{expandedCar.year} {expandedCar.make} {expandedCar.model}</p>
                    <p className="text-sm" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>{expandedCar.dealer.name}</p>
                  </div>

                  <Textarea
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="min-h-[120px] resize-none"
                    style={{
                      backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)',
                      color: isDarkMode ? '#ffffff' : '#1a1a1a',
                      border: `1px solid ${isDarkMode ? '#404040' : '#d1d5db'}`
                    }}
                  />

                  <Button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (chatMessage.trim()) {
                        const existingChat = chats.find(c => c.carId === expandedCar.id);
                        if (!existingChat) {
                          setChats([...chats, { 
                            carId: expandedCar.id, 
                            messages: [{
                              id: Date.now(),
                              text: chatMessage,
                              sender: 'user',
                              timestamp: new Date()
                            }]
                          }]);
                        } else {
                          setChats(chats.map(chat => 
                            chat.carId === expandedCar.id 
                              ? {
                                  ...chat,
                                  messages: [...chat.messages, {
                                    id: Date.now(),
                                    text: chatMessage,
                                    sender: 'user',
                                    timestamp: new Date()
                                  }]
                                }
                              : chat
                          ));
                        }
                        setShowChatPopup(false);
                        setExpandedCar(null);
                        setActiveTab("chats");
                        setSelectedChatCarId(expandedCar.id);
                      }
                    }}
                    className="w-full py-6 text-lg font-semibold rounded-lg transition-all"
                    style={{ 
                      background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                      boxShadow: `0 8px 32px rgba(0, 168, 107, 0.3)`,
                      color: '#fff'
                    }}
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Home Location Picker Modal */}
      {showHomeLocationPicker && (
        <div 
          className="fixed inset-0 z-50 backdrop-blur-sm flex items-center justify-center p-4"
          style={{
            backgroundColor: isDarkMode ? 'rgba(0, 0, 0, 0.8)' : 'rgba(0, 0, 0, 0.4)'
          }}
          onClick={() => setShowHomeLocationPicker(false)}
        >
          <div 
            className="rounded-2xl max-w-md w-full transition-colors duration-300"
            style={{
              backgroundColor: isDarkMode ? '#171717' : '#ffffff',
              color: isDarkMode ? '#ffffff' : '#1a1a1a'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div 
              className="p-6 flex items-center justify-between"
              style={{
                borderBottomColor: isDarkMode ? '#262626' : '#e5e7eb',
                borderBottomWidth: '1px',
                borderBottomStyle: 'solid'
              }}
            >
              <div className="flex items-center gap-3">
                <HomeIcon className="w-6 h-6" style={{ color: jade }} />
                <h2 className="text-2xl font-bold">Set Home Location</h2>
              </div>
              <button
                onClick={() => setShowHomeLocationPicker(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{
                  backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)',
                  color: isDarkMode ? '#ffffff' : '#1a1a1a'
                }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              <p 
                className="text-sm"
                style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}
              >
                Set your home postal code to quickly return to listings near you.
              </p>

              {/* Postal Code Input */}
              <div>
                <label 
                  className="block text-sm font-semibold mb-2"
                  style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}
                >
                  Home Postal Code
                </label>
                <input
                  type="text"
                  value={homePostalCode}
                  onChange={(e) => setHomePostalCode(e.target.value.toUpperCase())}
                  placeholder="e.g., M5H 2N2"
                  className="w-full p-4 rounded-xl text-lg font-semibold transition-all"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)',
                    border: `2px solid ${jade}40`,
                    color: isDarkMode ? '#ffffff' : '#1a1a1a',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.currentTarget.style.border = `2px solid ${jade}`}
                  onBlur={(e) => e.currentTarget.style.border = `2px solid ${jade}40`}
                />
              </div>

              {/* Save Button */}
              <Button
                onClick={() => {
                  setShowHomeLocationPicker(false);
                }}
                disabled={!homePostalCode}
                className="w-full py-4 text-lg font-semibold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: homePostalCode 
                    ? `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`
                    : isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(200, 200, 200, 0.5)',
                  color: homePostalCode ? '#ffffff' : isDarkMode ? '#737373' : '#a3a3a3',
                  border: 'none',
                  boxShadow: homePostalCode ? `0 8px 32px rgba(0, 168, 107, 0.3)` : 'none'
                }}
              >
                Save Home Location
              </Button>

              {homePostalCode && (
                <button
                  onClick={() => {
                    setHomePostalCode("");
                    setShowHomeLocationPicker(false);
                  }}
                  className="w-full p-3 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)',
                    color: isDarkMode ? '#a3a3a3' : '#737373'
                  }}
                >
                  Clear Home Location
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Location Picker Modal */}
      {showLocationPicker && (
        <div 
          className="fixed inset-0 z-50 backdrop-blur-sm flex items-center justify-center p-4"
          style={{
            backgroundColor: isDarkMode ? 'rgba(0, 0, 0, 0.8)' : 'rgba(0, 0, 0, 0.4)'
          }}
          onClick={() => setShowLocationPicker(false)}
        >
          <div 
            className="rounded-2xl max-w-md w-full transition-colors duration-300"
            style={{
              backgroundColor: isDarkMode ? '#171717' : '#ffffff',
              color: isDarkMode ? '#ffffff' : '#1a1a1a'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div 
              className="p-6 flex items-center justify-between"
              style={{
                borderBottomColor: isDarkMode ? '#262626' : '#e5e7eb',
                borderBottomWidth: '1px',
                borderBottomStyle: 'solid'
              }}
            >
              <div className="flex items-center gap-3">
                <MapPin className="w-6 h-6" style={{ color: gold }} />
                <h2 className="text-2xl font-bold">Select Location</h2>
              </div>
              <button
                onClick={() => setShowLocationPicker(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{
                  backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)',
                  color: isDarkMode ? '#ffffff' : '#1a1a1a'
                }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Postal Code Search */}
              <div>
                <label 
                  className="block text-sm font-semibold mb-2"
                  style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}
                >
                  Postal Code
                </label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value.toUpperCase())}
                  placeholder="e.g., M5H 2N2"
                  className="w-full p-4 rounded-xl text-lg font-semibold transition-all"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)',
                    border: `2px solid ${gold}40`,
                    color: isDarkMode ? '#ffffff' : '#1a1a1a',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.currentTarget.style.border = `2px solid ${gold}`}
                  onBlur={(e) => e.currentTarget.style.border = `2px solid ${gold}40`}
                />
              </div>

              {/* Distance Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label 
                    className="text-sm font-semibold"
                    style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}
                  >
                    Max Distance
                  </label>
                  <span 
                    className="text-lg font-bold"
                    style={{ color: gold }}
                  >
                    {maxDistance} km
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="500"
                  step="10"
                  value={maxDistance}
                  onChange={(e) => setMaxDistance(Number(e.target.value))}
                  className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: isDarkMode 
                      ? `linear-gradient(to right, ${gold} 0%, ${gold} ${(maxDistance - 10) / 4.9}%, rgba(38, 38, 38, 0.5) ${(maxDistance - 10) / 4.9}%, rgba(38, 38, 38, 0.5) 100%)`
                      : `linear-gradient(to right, ${gold} 0%, ${gold} ${(maxDistance - 10) / 4.9}%, rgba(200, 200, 200, 0.5) ${(maxDistance - 10) / 4.9}%, rgba(200, 200, 200, 0.5) 100%)`
                  }}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-xs" style={{ color: isDarkMode ? '#737373' : '#a3a3a3' }}>10 km</span>
                  <span className="text-xs" style={{ color: isDarkMode ? '#737373' : '#a3a3a3' }}>500 km</span>
                </div>
              </div>

              {/* Quick Distance Buttons */}
              <div className="grid grid-cols-4 gap-2">
                {[25, 50, 100, 200].map((distance) => (
                  <button
                    key={distance}
                    onClick={() => setMaxDistance(distance)}
                    className="p-3 rounded-lg text-sm font-semibold transition-all hover:scale-105 active:scale-95"
                    style={{
                      backgroundColor: maxDistance === distance
                        ? isDarkMode
                          ? `rgba(255, 215, 0, 0.2)`
                          : `rgba(255, 215, 0, 0.15)`
                        : isDarkMode
                          ? 'rgba(38, 38, 38, 0.5)'
                          : 'rgba(248, 249, 250, 0.8)',
                      border: maxDistance === distance ? `2px solid ${gold}` : '2px solid transparent',
                      color: maxDistance === distance ? gold : isDarkMode ? '#ffffff' : '#1a1a1a'
                    }}
                  >
                    {distance}km
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div 
                style={{
                  borderTopColor: isDarkMode ? '#262626' : '#e5e7eb',
                  borderTopWidth: '1px',
                  borderTopStyle: 'solid'
                }}
              />

              {/* Major Canadian Cities */}
              <div>
                <label 
                  className="block text-sm font-semibold mb-3"
                  style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}
                >
                  Or Select a City
                </label>
                <div className="space-y-2">
                  {[
                    "All Locations",
                    "Toronto, ON",
                    "Vancouver, BC",
                    "Montreal, QC",
                    "Calgary, AB",
                    "Edmonton, AB",
                    "Ottawa, ON",
                    "Winnipeg, MB",
                    "Quebec City, QC",
                    "Hamilton, ON"
                  ].map((location) => (
                    <button
                      key={location}
                      onClick={() => {
                        setSelectedLocation(location);
                        setPostalCode("");
                        setShowLocationPicker(false);
                      }}
                      className="w-full p-3 rounded-xl text-left transition-all hover:scale-[1.02] active:scale-[0.98]"
                      style={{
                        backgroundColor: selectedLocation === location
                          ? isDarkMode
                            ? `rgba(255, 215, 0, 0.15)`
                            : `rgba(255, 215, 0, 0.1)`
                          : isDarkMode
                            ? 'rgba(38, 38, 38, 0.5)'
                            : 'rgba(248, 249, 250, 0.8)',
                        border: selectedLocation === location ? `2px solid ${gold}` : '2px solid transparent'
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm">{location}</span>
                        {selectedLocation === location && (
                          <div 
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: gold }}
                          />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Apply Button */}
              <Button
                onClick={() => {
                  if (postalCode) {
                    setSelectedLocation(`${postalCode} (${maxDistance}km)`);
                  }
                  setShowLocationPicker(false);
                }}
                className="w-full py-4 text-lg font-semibold rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`,
                  color: '#1a1a1a',
                  border: 'none',
                  boxShadow: `0 8px 32px rgba(255, 215, 0, 0.3)`
                }}
              >
                Apply Location Filter
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Statistics Modal */}
      {showStats && (
        <div 
          className="fixed inset-0 z-50 backdrop-blur-sm flex items-center justify-center p-4"
          style={{
            backgroundColor: isDarkMode ? 'rgba(0, 0, 0, 0.8)' : 'rgba(0, 0, 0, 0.4)'
          }}
          onClick={() => setShowStats(false)}
        >
          <div 
            className="rounded-2xl max-w-md w-full transition-colors duration-300"
            style={{
              backgroundColor: isDarkMode ? '#171717' : '#ffffff',
              color: isDarkMode ? '#ffffff' : '#1a1a1a'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div 
              className="p-6 flex items-center justify-between"
              style={{
                borderBottomColor: isDarkMode ? '#262626' : '#e5e7eb',
                borderBottomWidth: '1px',
                borderBottomStyle: 'solid'
              }}
            >
              <div className="flex items-center gap-3">
                <BarChart3 className="w-6 h-6" style={{ color: jade }} />
                <h2 className="text-2xl font-bold">Your Statistics</h2>
              </div>
              <button
                onClick={() => setShowStats(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{
                  backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)',
                  color: isDarkMode ? '#ffffff' : '#1a1a1a'
                }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Total Swipes */}
              <div 
                className="rounded-xl p-6"
                style={{
                  background: isDarkMode 
                    ? `linear-gradient(135deg, rgba(0, 168, 107, 0.1) 0%, rgba(0, 168, 107, 0.05) 100%)`
                    : `linear-gradient(135deg, rgba(0, 168, 107, 0.08) 0%, rgba(0, 168, 107, 0.03) 100%)`,
                  border: `2px solid ${jade}40`
                }}
              >
                <p 
                  className="text-sm font-semibold uppercase tracking-wider mb-2"
                  style={{ color: jade }}
                >
                  Total Swipes
                </p>
                <p className="text-5xl font-bold">{totalSwipes}</p>
              </div>

              {/* Matches */}
              <div 
                className="rounded-xl p-6"
                style={{
                  background: isDarkMode 
                    ? `linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(255, 215, 0, 0.05) 100%)`
                    : `linear-gradient(135deg, rgba(255, 215, 0, 0.08) 0%, rgba(255, 215, 0, 0.03) 100%)`,
                  border: `2px solid ${gold}40`
                }}
              >
                <p 
                  className="text-sm font-semibold uppercase tracking-wider mb-2"
                  style={{ color: gold }}
                >
                  Cars Liked
                </p>
                <p className="text-5xl font-bold">{likedCars.length}</p>
              </div>

              {/* Match Rate */}
              <div 
                className="rounded-xl p-6"
                style={{
                  backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.5)' : 'rgba(248, 249, 250, 0.8)'
                }}
              >
                <p 
                  className="text-sm font-semibold uppercase tracking-wider mb-2"
                  style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}
                >
                  Like Rate
                </p>
                <p className="text-5xl font-bold">
                  {totalSwipes > 0 ? Math.round((likedCars.length / totalSwipes) * 100) : 0}%
                </p>
              </div>

              {/* Fun Fact */}
              <div 
                className="rounded-xl p-4 text-center"
                style={{
                  backgroundColor: isDarkMode ? 'rgba(38, 38, 38, 0.3)' : 'rgba(248, 249, 250, 0.5)'
                }}
              >
                <p 
                  className="text-sm"
                  style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}
                >
                  {totalSwipes === 0 && "Start swiping to see your stats!"}
                  {totalSwipes > 0 && totalSwipes < 10 && "You're just getting started! 🚗"}
                  {totalSwipes >= 10 && totalSwipes < 50 && "You're on a roll! Keep swiping! 🔥"}
                  {totalSwipes >= 50 && totalSwipes < 100 && "Wow! You're a car enthusiast! 🌟"}
                  {totalSwipes >= 100 && "You're a Carly power user! 🏆"}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
      )}

      {/* Add Car Dialog */}
      <Dialog open={showAddCarDialog} onOpenChange={setShowAddCarDialog}>
        <DialogContent 
          className="max-w-md"
          style={{
            background: isDarkMode 
              ? `linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%)`
              : `linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)`,
            border: `2px solid ${isDarkMode ? '#404040' : '#e0e0e0'}`,
            color: isDarkMode ? '#ffffff' : '#1a1a1a'
          }}
        >
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Add Your Car</DialogTitle>
          </DialogHeader>

          {!addCarMethod ? (
            <div className="space-y-4 py-4">
              <p className="text-sm text-neutral-500">Choose how you'd like to add your car:</p>
              
              <Button
                onClick={() => setAddCarMethod("vin")}
                className="w-full py-6 text-lg font-semibold rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{ 
                  background: `linear-gradient(135deg, ${jade} 0%, #008c5a 100%)`,
                  color: '#ffffff',
                  boxShadow: `0 8px 32px rgba(0, 168, 107, 0.3)`
                }}
              >
                <Scan className="w-5 h-5 mr-2" />
                Scan VIN Number
              </Button>

              <Button
                onClick={() => setAddCarMethod("manual")}
                className="w-full py-6 text-lg font-semibold rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{ 
                  background: isDarkMode 
                    ? `linear-gradient(135deg, #3d3d3d 0%, #2a2a2a 100%)`
                    : `linear-gradient(135deg, #f5f5f5 0%, #e5e5e5 100%)`,
                  border: `2px solid ${jade}`,
                  color: isDarkMode ? '#ffffff' : '#1a1a1a',
                  boxShadow: `0 8px 32px rgba(0, 168, 107, 0.2)`
                }}
              >
                <Edit className="w-5 h-5 mr-2" />
                Enter Manually
              </Button>
            </div>
          ) : addCarMethod === "vin" ? (
            <div className="py-4">
              <VinDecoder 
                isDarkMode={isDarkMode}
                onAddCar={(vinData, vinValue) => {
                  if (vinData.isValid) {
                    const baseCar = {
                      id: Date.now(),
                      make: vinData.make || vinData.manufacturer || "Unknown",
                      model: vinData.model || "Decoded Vehicle",
                      year: vinData.modelYear || new Date().getFullYear(),
                      price: "$0",
                      mileage: "0 mi",
                      image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
                      vin: vinValue,
                      description: `${vinData.bodyStyle || ''} ${vinData.driveType || ''} ${vinData.fuelType || ''}`.trim() || `VIN: ${vinValue}`,
                      location: vinData.country || "Unknown",
                      distance: "N/A",
                      trim: vinData.trim || vinData.series || undefined,
                      bodyStyle: vinData.bodyStyle,
                      driveType: vinData.driveType,
                      fuelType: vinData.fuelType,
                      engine: vinData.engineSize ? `${vinData.engineSize}L ${vinData.engineCylinders || ''}-cyl` : undefined,
                      transmission: vinData.transmission,
                    };
                    const appraisal = appraiseCar(baseCar);
                    const newCar = { ...baseCar, ...appraisal };
                    setMyCarInventory([...myCarInventory, newCar]);
                    setShowAddCarDialog(false);
                    setVinNumber("");
                    setAddCarMethod(null);
                  }
                }}
              />
              
              <div className="flex gap-2 mt-4">
                <Button
                  onClick={() => setAddCarMethod(null)}
                  className="flex-1"
                  style={{
                    background: isDarkMode ? '#2d2d2d' : '#f5f5f5',
                    border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                    color: isDarkMode ? '#ffffff' : '#1a1a1a'
                  }}
                >
                  Back
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="make" className="text-sm font-medium mb-2 block">Make</Label>
                <div 
                  className="rounded-lg overflow-hidden"
                  style={{
                    background: isDarkMode ? '#1a1a1a' : '#ffffff',
                    border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`
                  }}
                >
                  <div className="max-h-48 overflow-y-auto">
                    {Object.keys(carMakesAndModels).map((make) => (
                      <button
                        key={make}
                        onClick={() => setManualCarData({...manualCarData, make, model: ""})}
                        className="w-full px-4 py-2.5 text-left transition-all hover:scale-[1.01]"
                        style={{
                          background: manualCarData.make === make 
                            ? `linear-gradient(135deg, ${jade} 0%, #008c5a 100%)`
                            : 'transparent',
                          color: manualCarData.make === make ? '#ffffff' : isDarkMode ? '#ffffff' : '#1a1a1a',
                          borderBottom: `1px solid ${isDarkMode ? '#2d2d2d' : '#f0f0f0'}`
                        }}
                      >
                        {make}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {manualCarData.make && (
                <div>
                  <Label htmlFor="model" className="text-sm font-medium mb-2 block">Model</Label>
                  <div 
                    className="rounded-lg overflow-hidden"
                    style={{
                      background: isDarkMode ? '#1a1a1a' : '#ffffff',
                      border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`
                    }}
                  >
                    <div className="max-h-48 overflow-y-auto">
                      {availableModels.map((model) => (
                        <button
                          key={model}
                          onClick={() => setManualCarData({...manualCarData, model, trim: ""})}
                          className="w-full px-4 py-2.5 text-left transition-all hover:scale-[1.01]"
                          style={{
                            background: manualCarData.model === model 
                              ? `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`
                              : 'transparent',
                            color: manualCarData.model === model ? '#000000' : isDarkMode ? '#ffffff' : '#1a1a1a',
                            borderBottom: `1px solid ${isDarkMode ? '#2d2d2d' : '#f0f0f0'}`
                          }}
                        >
                          {model}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {manualCarData.model && availableTrims.length > 0 && (
                <div>
                  <Label htmlFor="trim" className="text-sm font-medium mb-2 block">Trim Level</Label>
                  <div 
                    className="rounded-lg overflow-hidden"
                    style={{
                      background: isDarkMode ? '#1a1a1a' : '#ffffff',
                      border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`
                    }}
                  >
                    <div className="max-h-48 overflow-y-auto">
                      {availableTrims.map((trim) => (
                        <button
                          key={trim}
                          onClick={() => setManualCarData({...manualCarData, trim})}
                          className="w-full px-4 py-2.5 text-left transition-all hover:scale-[1.01]"
                          style={{
                            background: manualCarData.trim === trim 
                              ? `linear-gradient(135deg, ${jade} 0%, #008c5a 100%)`
                              : 'transparent',
                            color: manualCarData.trim === trim ? '#ffffff' : isDarkMode ? '#ffffff' : '#1a1a1a',
                            borderBottom: `1px solid ${isDarkMode ? '#2d2d2d' : '#f0f0f0'}`
                          }}
                        >
                          {trim}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="year" className="text-sm font-medium mb-2 block">Year</Label>
                  <Input
                    id="year"
                    placeholder="2024"
                    value={manualCarData.year}
                    onChange={(e) => setManualCarData({...manualCarData, year: e.target.value})}
                    style={{
                      background: isDarkMode ? '#1a1a1a' : '#ffffff',
                      border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                      color: isDarkMode ? '#ffffff' : '#1a1a1a'
                    }}
                  />
                </div>

                <div>
                  <Label htmlFor="price" className="text-sm font-medium mb-2 block">Price</Label>
                  <Input
                    id="price"
                    placeholder="$25,000"
                    value={manualCarData.price}
                    onChange={(e) => setManualCarData({...manualCarData, price: e.target.value})}
                    style={{
                      background: isDarkMode ? '#1a1a1a' : '#ffffff',
                      border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                      color: isDarkMode ? '#ffffff' : '#1a1a1a'
                    }}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="mileage" className="text-sm font-medium mb-2 block">Mileage</Label>
                <Input
                  id="mileage"
                  placeholder="50,000 mi"
                  value={manualCarData.mileage}
                  onChange={(e) => setManualCarData({...manualCarData, mileage: e.target.value})}
                  style={{
                    background: isDarkMode ? '#1a1a1a' : '#ffffff',
                    border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                    color: isDarkMode ? '#ffffff' : '#1a1a1a'
                  }}
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-sm font-medium mb-2 block">Description (Optional)</Label>
                <Input
                  id="description"
                  placeholder="Add details about your car"
                  value={manualCarData.description}
                  onChange={(e) => setManualCarData({...manualCarData, description: e.target.value})}
                  style={{
                    background: isDarkMode ? '#1a1a1a' : '#ffffff',
                    border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                    color: isDarkMode ? '#ffffff' : '#1a1a1a'
                  }}
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  onClick={() => setAddCarMethod(null)}
                  className="flex-1"
                  style={{
                    background: isDarkMode ? '#2d2d2d' : '#f5f5f5',
                    border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                    color: isDarkMode ? '#ffffff' : '#1a1a1a'
                  }}
                >
                  Back
                </Button>
                <Button
                  onClick={() => {
                    if (manualCarData.make && manualCarData.model && manualCarData.year) {
                      const baseCar = {
                        id: Date.now(),
                        make: manualCarData.make,
                        model: manualCarData.model,
                        year: parseInt(manualCarData.year) || 2024,
                        price: manualCarData.price || "$0",
                        mileage: manualCarData.mileage || "0 mi",
                        image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
                        description: manualCarData.description
                      };
                      const appraisal = appraiseCar(baseCar);
                      const newCar = { ...baseCar, ...appraisal };
                      setMyCarInventory([...myCarInventory, newCar]);
                      setShowAddCarDialog(false);
                    }
                  }}
                  disabled={!manualCarData.make || !manualCarData.model || !manualCarData.year}
                  className="flex-1"
                  style={{ 
                    background: (manualCarData.make && manualCarData.model && manualCarData.year)
                      ? `linear-gradient(135deg, ${jade} 0%, #008c5a 100%)`
                      : isDarkMode ? '#2d2d2d' : '#e5e5e5',
                    color: (manualCarData.make && manualCarData.model && manualCarData.year) ? '#ffffff' : '#888888',
                    opacity: (manualCarData.make && manualCarData.model && manualCarData.year) ? 1 : 0.5
                  }}
                >
                  Add Car
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <TestDriveScheduler
        isOpen={showScheduler}
        onClose={() => setShowScheduler(false)}
        car={expandedCar || undefined}
      />

      {/* Preferences Dialog - Desktop Only */}
      <Dialog open={showPreferences} onOpenChange={setShowPreferences}>
        <DialogContent 
          className="max-w-md max-h-[85vh] overflow-y-auto"
          style={{
            backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
            border: `2px solid ${isDarkMode ? '#262626' : '#e5e5e5'}`
          }}
        >
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b" style={{ borderColor: isDarkMode ? '#262626' : '#e5e5e5' }}>
              <Settings className="w-6 h-6" style={{ color: jade }} />
              <h2 className="text-2xl font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Preferences</h2>
            </div>

            <div className="space-y-4">
              {/* Dark/Light Mode Toggle */}
              <div className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                <div className="flex items-center gap-3">
                  {isDarkMode ? (
                    <Moon className="w-5 h-5" style={{ color: jade }} />
                  ) : (
                    <Sun className="w-5 h-5" style={{ color: gold }} />
                  )}
                  <div>
                    <p className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Dark Mode</p>
                    <p className="text-sm opacity-60" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Toggle dark/light theme</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="relative w-12 h-6 rounded-full transition-all"
                  style={{
                    backgroundColor: isDarkMode ? jade : '#d1d5db'
                  }}
                >
                  <div
                    className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all"
                    style={{
                      left: isDarkMode ? '28px' : '4px'
                    }}
                  />
                </button>
              </div>

              {/* Show Likes Toggle */}
              <div className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                <div>
                  <p className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Show Likes</p>
                  <p className="text-sm opacity-60" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Display likes on listings</p>
                </div>
                <button
                  onClick={() => setShowLikes(!showLikes)}
                  className="relative w-12 h-6 rounded-full transition-all"
                  style={{
                    backgroundColor: showLikes ? jade : '#d1d5db'
                  }}
                >
                  <div
                    className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all"
                    style={{
                      left: showLikes ? '28px' : '4px'
                    }}
                  />
                </button>
              </div>

              {/* Show Appointments Toggle */}
              <div className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                <div>
                  <p className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Show Appointments</p>
                  <p className="text-sm opacity-60" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Display appointments on listings</p>
                </div>
                <button
                  onClick={() => setShowAppointments(!showAppointments)}
                  className="relative w-12 h-6 rounded-full transition-all"
                  style={{
                    backgroundColor: showAppointments ? jade : '#d1d5db'
                  }}
                >
                  <div
                    className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all"
                    style={{
                      left: showAppointments ? '28px' : '4px'
                    }}
                  />
                </button>
              </div>

              {/* Show Analytics Toggle */}
              <div className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                <div>
                  <p className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Show Analytics</p>
                  <p className="text-sm opacity-60" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Display analytics on listings</p>
                </div>
                <button
                  onClick={() => setShowAnalytics(!showAnalytics)}
                  className="relative w-12 h-6 rounded-full transition-all"
                  style={{
                    backgroundColor: showAnalytics ? jade : '#d1d5db'
                  }}
                >
                  <div
                    className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all"
                    style={{
                      left: showAnalytics ? '28px' : '4px'
                    }}
                  />
                </button>
              </div>

              {/* Location Settings Section */}
              <div className="pt-4 border-t" style={{ borderColor: isDarkMode ? '#262626' : '#e5e5e5' }}>
                <p className="text-sm font-semibold mb-3 opacity-60" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>LOCATION SETTINGS</p>
                
                {/* Home Location Button */}
                <button
                  onClick={() => {
                    setShowPreferences(false);
                    setShowHomeLocationPicker(true);
                  }}
                  className="w-full p-4 rounded-lg mb-3 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-between"
                  style={{ 
                    backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                    border: `2px solid ${jade}`
                  }}
                >
                  <div className="flex items-center gap-3">
                    <HomeIcon className="w-5 h-5" style={{ color: jade }} />
                    <div className="text-left">
                      <p className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Home Location</p>
                      <p className="text-sm opacity-60" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                        {homePostalCode || "Not set"}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-40" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }} />
                </button>

                {/* Search Location Button */}
                <button
                  onClick={() => {
                    setShowPreferences(false);
                    setShowLocationPicker(true);
                  }}
                  className="w-full p-4 rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-between"
                  style={{ 
                    backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                    border: `2px solid ${gold}`
                  }}
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5" style={{ color: gold }} />
                    <div className="text-left">
                      <p className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>Search Location</p>
                      <p className="text-sm opacity-60" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                        {selectedLocation}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 opacity-40" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }} />
                </button>
              </div>

              {/* Placeholder Toggles */}
              {[
                { label: 'Notifications', description: 'Receive push notifications' },
                { label: 'Email Updates', description: 'Get email about new listings' },
                { label: 'Price Alerts', description: 'Alert when prices drop' }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                  <div>
                    <p className="font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>{item.label}</p>
                    <p className="text-sm opacity-60" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>{item.description}</p>
                  </div>
                  <button
                    className="relative w-12 h-6 rounded-full transition-all"
                    style={{
                      backgroundColor: '#d1d5db'
                    }}
                  >
                    <div
                      className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-all"
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Car Details Dialog */}
      <Dialog open={!!expandedCar && !showScheduler} onOpenChange={(open) => !open && setExpandedCar(null)}>
        <DialogContent 
          className="max-w-6xl max-h-[90vh] overflow-y-auto p-0"
          style={{
            backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
            border: `2px solid ${isDarkMode ? '#262626' : '#e5e5e5'}`
          }}
        >
          {expandedCar && (
            <div className="grid md:grid-cols-2 gap-0">
              {/* Left Column - Images & Gallery */}
              <div className="p-6 space-y-4" style={{ backgroundColor: isDarkMode ? '#0a0a0a' : '#f9fafb' }}>
                {/* Main Image */}
                <div className="relative rounded-xl overflow-hidden" style={{ height: '400px' }}>
                  <img
                    src={expandedCar.images?.[expandedCarImageIndex] || expandedCar.image}
                    alt={`${expandedCar.make} ${expandedCar.model}`}
                    className="w-full h-full object-cover"
                  />
                  {expandedCar.images && expandedCar.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setExpandedCarImageIndex((prev) => prev === 0 ? expandedCar.images.length - 1 : prev - 1)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full backdrop-blur-md transition-all hover:scale-110"
                        style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)', border: `2px solid ${jade}` }}
                      >
                        <ChevronLeft className="w-5 h-5 text-white" />
                      </button>
                      <button
                        onClick={() => setExpandedCarImageIndex((prev) => prev === expandedCar.images.length - 1 ? 0 : prev + 1)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full backdrop-blur-md transition-all hover:scale-110"
                        style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)', border: `2px solid ${gold}` }}
                      >
                        <ChevronRight className="w-5 h-5 text-white" />
                      </button>
                    </>
                  )}
                  {/* Image Counter */}
                  {expandedCar.images && expandedCar.images.length > 1 && (
                    <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full backdrop-blur-md text-white text-sm font-medium" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
                      {expandedCarImageIndex + 1} / {expandedCar.images.length}
                    </div>
                  )}
                </div>

                {/* Thumbnail Gallery */}
                {expandedCar.images && expandedCar.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {expandedCar.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setExpandedCarImageIndex(idx)}
                        className="relative rounded-lg overflow-hidden transition-all hover:scale-105"
                        style={{
                          height: '80px',
                          border: expandedCarImageIndex === idx ? `3px solid ${jade}` : `2px solid ${isDarkMode ? '#262626' : '#e5e5e5'}`,
                          opacity: expandedCarImageIndex === idx ? 1 : 0.6
                        }}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Social Proof */}
                <div className="flex items-center gap-3 pt-2">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ backgroundColor: isDarkMode ? '#262626' : '#ffffff', border: `1px solid ${jade}40` }}>
                    <Heart className="w-4 h-4" style={{ color: jade }} />
                    <span className="text-sm font-medium text-white">{Math.floor(Math.random() * 50) + 10} likes</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ backgroundColor: isDarkMode ? '#262626' : '#ffffff', border: `1px solid ${gold}40` }}>
                    <Calendar className="w-4 h-4" style={{ color: gold }} />
                    <span className="text-sm font-medium text-white">{Math.floor(Math.random() * 15) + 3} test drives</span>
                  </div>
                </div>
              </div>

              {/* Right Column - Details & Actions */}
              <div className="p-6 space-y-5 overflow-y-auto" style={{ maxHeight: '85vh' }}>
                {/* Header */}
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold mb-1" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                        {expandedCar.year} {expandedCar.make} {expandedCar.model}
                      </h2>
                      <p className="text-base" style={{ color: isDarkMode ? '#a3a3af' : '#737373' }}>
                        {expandedCar.trim}
                      </p>
                    </div>
                    <PricingScore 
                      carId={expandedCar.id}
                      price={expandedCar.price}
                      make={expandedCar.make}
                      model={expandedCar.model}
                      year={expandedCar.year}
                      compact={true}
                    />
                  </div>
                  <p className="text-3xl font-bold" style={{ color: gold }}>
                    {expandedCar.price}
                  </p>
                </div>

                {/* Primary Actions */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      const existingChat = chats.find(c => c.carId === expandedCar.id);
                      if (!existingChat) {
                        setChats([...chats, {
                          carId: expandedCar.id,
                          dealerName: expandedCar.dealer?.name || 'Dealer',
                          lastMessage: '',
                          timestamp: new Date(),
                          unread: 0,
                          messages: []
                        }]);
                      }
                      setSelectedChatCarId(expandedCar.id);
                      setExpandedCar(null);
                    }}
                    className="px-4 py-3 rounded-lg font-semibold transition-all hover:scale-105 flex items-center justify-center gap-2"
                    style={{
                      background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                      color: '#ffffff'
                    }}
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat
                  </button>
                  
                  <button
                    onClick={() => setShowScheduler(true)}
                    className="px-4 py-3 rounded-lg font-semibold transition-all hover:scale-105 flex items-center justify-center gap-2"
                    style={{
                      background: `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`,
                      color: '#1a1a1a'
                    }}
                  >
                    <Calendar className="w-4 h-4" />
                    Test Drive
                  </button>
                </div>

                {/* Specifications */}
                <div>
                  <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide text-white">
                    Key Specs
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                      <div className="flex items-center gap-2 mb-1">
                        <Gauge className="w-3.5 h-3.5" style={{ color: jade }} />
                        <span className="text-xs opacity-60 text-white">Mileage</span>
                      </div>
                      <p className="text-sm font-semibold text-white">{expandedCar.mileage}</p>
                    </div>
                    <div className="p-3 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                      <div className="flex items-center gap-2 mb-1">
                        <Car className="w-3.5 h-3.5" style={{ color: jade }} />
                        <span className="text-xs opacity-60 text-white">Body</span>
                      </div>
                      <p className="text-sm font-semibold text-white">{expandedCar.bodyType}</p>
                    </div>
                    <div className="p-3 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                      <div className="flex items-center gap-2 mb-1">
                        <Fuel className="w-3.5 h-3.5" style={{ color: jade }} />
                        <span className="text-xs opacity-60 text-white">Fuel</span>
                      </div>
                      <p className="text-sm font-semibold text-white">{expandedCar.fuelType}</p>
                    </div>
                    <div className="p-3 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                      <div className="flex items-center gap-2 mb-1">
                        <Settings className="w-3.5 h-3.5" style={{ color: jade }} />
                        <span className="text-xs opacity-60 text-white">Trans</span>
                      </div>
                      <p className="text-sm font-semibold text-white">{expandedCar.transmission}</p>
                    </div>
                    {expandedCar.exteriorColor && (
                      <div className="p-3 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                        <div className="flex items-center gap-2 mb-1">
                          <Palette className="w-3.5 h-3.5" style={{ color: jade }} />
                          <span className="text-xs opacity-60 text-white">Color</span>
                        </div>
                        <p className="text-sm font-semibold text-white">{expandedCar.exteriorColor}</p>
                      </div>
                    )}
                    {expandedCar.condition && (
                      <div className="p-3 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                        <div className="flex items-center gap-2 mb-1">
                          <BadgeCheck className="w-3.5 h-3.5" style={{ color: jade }} />
                          <span className="text-xs opacity-60 text-white">Condition</span>
                        </div>
                        <p className="text-sm font-semibold text-white">{expandedCar.condition}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Description */}
                {expandedCar.description && (
                  <div>
                    <h3 className="text-sm font-semibold mb-2 uppercase tracking-wide" style={{ color: isDarkMode ? '#a3a3af' : '#737373' }}>
                      Description
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: isDarkMode ? '#d1d5db' : '#4b5563' }}>
                      {expandedCar.description}
                    </p>
                  </div>
                )}

                {/* Features */}
                {expandedCar.features && expandedCar.features.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold mb-2 uppercase tracking-wide" style={{ color: isDarkMode ? '#a3a3af' : '#737373' }}>
                      Features
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {expandedCar.features.slice(0, 8).map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-full text-xs"
                          style={{
                            backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                            border: `1px solid ${isDarkMode ? '#404040' : '#e5e5e5'}`
                          }}
                        >
                          {feature}
                        </span>
                      ))}
                      {expandedCar.features.length > 8 && (
                        <span className="px-2.5 py-1 text-xs" style={{ color: isDarkMode ? '#a3a3af' : '#737373' }}>
                          +{expandedCar.features.length - 8} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Vehicle History */}
                <div>
                  <h3 className="text-sm font-semibold mb-2 uppercase tracking-wide" style={{ color: isDarkMode ? '#a3a3af' : '#737373' }}>
                    Vehicle History
                  </h3>
                  <CarfaxButton 
                    vin={expandedCar.vin}
                    carfaxUrl={expandedCar.carfaxUrl}
                    compact={false}
                  />
                </div>

                {/* Dealer Information */}
                {expandedCar.dealer && (
                  <div className="p-4 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                    <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide text-white">
                      Dealer
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: jade }}>
                          <Building2 className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-white">{expandedCar.dealer.name}</p>
                          <div className="flex items-center gap-1 text-xs" style={{ color: isDarkMode ? '#a3a3af' : '#737373' }}>
                            <MapPin className="w-3 h-3" />
                            <span>{expandedCar.dealer.location}</span>
                          </div>
                        </div>
                        {expandedCar.dealer.rating && (
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4" style={{ color: gold, fill: gold }} />
                            <span className="text-sm font-semibold">{expandedCar.dealer.rating}</span>
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => {
                          handleViewDealerProfile(expandedCar.dealer);
                          setExpandedCar(null);
                        }}
                        className="w-full px-3 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105"
                        style={{
                          backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
                          border: `1px solid ${jade}`,
                          color: jade
                        }}
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                )}

                {/* Secondary Actions */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => {
                      handleLike(expandedCar);
                      setExpandedCar(null);
                    }}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium transition-all hover:scale-105 flex items-center justify-center gap-2"
                    style={{
                      backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                      border: `2px solid ${jade}`,
                      color: jade
                    }}
                  >
                    <Heart className="w-4 h-4" />
                    Save
                  </button>
                  
                  <button
                    onClick={() => {
                      navigator.share?.({
                        title: `${expandedCar.year} ${expandedCar.make} ${expandedCar.model}`,
                        text: `Check out this ${expandedCar.year} ${expandedCar.make} ${expandedCar.model} for ${expandedCar.price}`,
                        url: window.location.href
                      }).catch(() => {
                        navigator.clipboard.writeText(window.location.href);
                      });
                    }}
                    className="px-4 py-2.5 rounded-lg text-sm font-medium transition-all hover:scale-105 flex items-center justify-center gap-2"
                    style={{
                      backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                      border: `2px solid ${isDarkMode ? '#404040' : '#e5e5e5'}`,
                      color: isDarkMode ? '#ffffff' : '#1a1a1a'
                    }}
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Swipe Up Action Modal */}
      <Dialog open={showSwipeUpModal} onOpenChange={setShowSwipeUpModal}>
        <DialogContent 
          className="max-w-md"
          style={{
            background: isDarkMode ? '#1a1a1a' : '#ffffff',
            border: `1px solid ${isDarkMode ? '#262626' : '#e5e5e5'}`,
            color: isDarkMode ? '#ffffff' : '#1a1a1a'
          }}
        >
          <DialogHeader>
            <DialogTitle style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
              Quick Actions
            </DialogTitle>
          </DialogHeader>
          
          {swipeUpCar && (
            <div className="space-y-4">
              {/* Car Preview */}
              <div className="flex items-center gap-3 p-3 rounded-lg" style={{ background: isDarkMode ? '#262626' : '#f5f5f5' }}>
                <img 
                  src={swipeUpCar.image} 
                  alt={`${swipeUpCar.make} ${swipeUpCar.model}`}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <div className="font-semibold">{swipeUpCar.year} {swipeUpCar.make} {swipeUpCar.model}</div>
                  <div className="text-sm" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                    {swipeUpCar.price}
                  </div>
                </div>
              </div>

              {/* Text Seller Button */}
              <button
                onClick={handleTextSeller}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all"
                style={{
                  background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                  color: '#ffffff'
                }}
              >
                <MessageCircle className="w-5 h-5" />
                Text Seller Now
              </button>

              {/* Add to List Section */}
              <div className="space-y-2">
                <div className="text-sm font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                  Add to List
                </div>
                
                {carLists.map(list => (
                  <button
                    key={list.id}
                    onClick={() => handleAddToList(list.id)}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all"
                    style={{
                      background: isDarkMode ? '#262626' : '#f5f5f5',
                      border: `1px solid ${isDarkMode ? '#404040' : '#e5e5e5'}`
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <Heart className="w-4 h-4" style={{ color: jade }} />
                      <span>{list.name}</span>
                    </div>
                    <span className="text-xs" style={{ color: isDarkMode ? '#737373' : '#a3a3a3' }}>
                      {list.carIds.length} cars
                    </span>
                  </button>
                ))}

                {/* Create New List Button */}
                <button
                  onClick={() => setShowNewListDialog(true)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all"
                  style={{
                    background: isDarkMode ? '#262626' : '#f5f5f5',
                    border: `2px dashed ${isDarkMode ? '#404040' : '#e5e5e5'}`,
                    color: gold
                  }}
                >
                  <Plus className="w-4 h-4" />
                  Create New List
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create New List Dialog */}
      <Dialog open={showNewListDialog} onOpenChange={setShowNewListDialog}>
        <DialogContent 
          className="max-w-sm"
          style={{
            background: isDarkMode ? '#1a1a1a' : '#ffffff',
            border: `1px solid ${isDarkMode ? '#262626' : '#e5e5e5'}`,
            color: isDarkMode ? '#ffffff' : '#1a1a1a'
          }}
        >
          <DialogHeader>
            <DialogTitle style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
              Create New List
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <input
              type="text"
              placeholder="List name..."
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg outline-none"
              style={{
                background: isDarkMode ? '#262626' : '#f5f5f5',
                border: `1px solid ${isDarkMode ? '#404040' : '#e5e5e5'}`,
                color: isDarkMode ? '#ffffff' : '#1a1a1a'
              }}
            />
            
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowNewListDialog(false);
                  setNewListName("");
                }}
                className="flex-1 px-4 py-2 rounded-lg transition-all"
                style={{
                  background: isDarkMode ? '#262626' : '#f5f5f5',
                  color: isDarkMode ? '#ffffff' : '#1a1a1a'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleCreateNewList}
                disabled={!newListName.trim()}
                className="flex-1 px-4 py-2 rounded-lg font-medium transition-all disabled:opacity-50"
                style={{
                  background: `linear-gradient(135deg, ${jade} 0%, #008f5d 100%)`,
                  color: '#ffffff'
                }}
              >
                Create
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {compareCars && (
        <ComparisonDialog
          open={compareDialogOpen}
          onOpenChange={setCompareDialogOpen}
          car1={compareCars[0]}
          car2={compareCars[1]}
        />
      )}

      {/* Social Proof Layer */}
      <SocialProof />

      {/* Dealer Profile Dialog */}
      {selectedDealer && (
        <DealerProfile
          dealer={selectedDealer}
          isOpen={dealerProfileOpen}
          onClose={() => {
            setDealerProfileOpen(false);
            setSelectedDealer(null);
            setShowDealerInventoryManagement(false);
          }}
          showInventoryManagement={showDealerInventoryManagement}
          dealerInventory={dealerInventory}
          onInventoryUpdate={setDealerInventory}
          showLikes={showLikes}
          showAppointments={showAppointments}
          showAnalytics={showAnalytics}
          onPublishListings={(publishedCars) => {
            // Add published cars to the main explore page
            const newCars = publishedCars.map((car, idx) => ({
              ...car,
              id: availableCars.length + idx + 1,
              priceValue: parseInt(car.price.replace(/[$,]/g, '')),
              mileageValue: parseInt(car.mileage.replace(/[,mi]/g, '')),
              location: selectedDealer?.location || "Unknown Location",
              distance: "0 mi",
              bodyType: car.bodyType || "Sedan",
              fuelType: car.fuelType || "Gas",
              transmission: car.transmission || "Automatic",
              drivetrain: car.drivetrain || "FWD",
              color: car.color || "Black",
              condition: car.condition || "Used",
              images: [car.image],
              specs: car.specs || [],
              dealer: selectedDealer,
            }));
            setAvailableCars([...availableCars, ...newCars]);
          }}
        />
      )}

      {/* List Car Dialog */}
      <Dialog open={showListCarDialog} onOpenChange={setShowListCarDialog}>
        <DialogContent 
          className="max-w-lg max-h-[90vh] overflow-y-auto"
          style={{
            backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
            border: `1px solid ${isDarkMode ? '#404040' : '#e0e0e0'}`
          }}
        >
          <DialogHeader>
            <DialogTitle style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5" style={{ color: gold }} />
                List Your Car for Sale
              </div>
            </DialogTitle>
          </DialogHeader>

          {listingCarId && (() => {
            const carToList = myCarInventory.find(c => c.id === listingCarId);
            if (!carToList) return null;

            return (
              <div className="space-y-4 py-4">
                {/* Car Preview */}
                <div className="p-3 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
                  <div className="flex items-center gap-3">
                    <img 
                      src={carToList.image} 
                      alt={`${carToList.make} ${carToList.model}`}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div>
                      <p className="font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                        {carToList.year} {carToList.make} {carToList.model}
                      </p>
                      {carToList.trim && (
                        <p className="text-sm" style={{ color: gold }}>{carToList.trim}</p>
                      )}
                      <p className="text-xs" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                        {carToList.mileage}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Photos Section */}
                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                    Photos
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {listingData.photos.map((photo, idx) => (
                      <div key={idx} className="relative aspect-square rounded-lg overflow-hidden">
                        <img src={photo} alt={`Photo ${idx + 1}`} className="w-full h-full object-cover" />
                        <button
                          onClick={() => setListingData({
                            ...listingData,
                            photos: listingData.photos.filter((_, i) => i !== idx)
                          })}
                          className="absolute top-1 right-1 w-5 h-5 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
                        >
                          <X className="w-3 h-3 text-white" />
                        </button>
                      </div>
                    ))}
                    {listingData.photos.length < 6 && (
                      <button
                        onClick={() => {
                          // Add placeholder photo for demo
                          const placeholderPhotos = [
                            "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=80",
                            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80",
                            "https://images.unsplash.com/photo-1542362567-b07e54358753?w=400&q=80",
                            "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&q=80",
                            "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&q=80",
                            "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&q=80"
                          ];
                          setListingData({
                            ...listingData,
                            photos: [...listingData.photos, placeholderPhotos[listingData.photos.length]]
                          });
                        }}
                        className="aspect-square rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-1"
                        style={{ 
                          borderColor: isDarkMode ? '#404040' : '#d0d0d0',
                          backgroundColor: isDarkMode ? '#262626' : '#f5f5f5'
                        }}
                      >
                        <Camera className="w-6 h-6" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }} />
                        <span className="text-xs" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Add Photo</span>
                      </button>
                    )}
                  </div>
                  <p className="text-xs" style={{ color: isDarkMode ? '#737373' : '#a3a3a3' }}>
                    Add up to 6 photos. First photo will be the main image.
                  </p>
                </div>

                {/* Asking Price */}
                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                    Asking Price *
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: gold }} />
                    <Input
                      type="text"
                      placeholder="25,000"
                      value={listingData.askingPrice}
                      onChange={(e) => setListingData({ ...listingData, askingPrice: e.target.value.replace(/[^0-9]/g, '') })}
                      className="pl-9"
                      style={{
                        backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                        borderColor: isDarkMode ? '#404040' : '#d0d0d0',
                        color: isDarkMode ? '#ffffff' : '#1a1a1a'
                      }}
                    />
                  </div>
                </div>

                {/* Condition */}
                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                    Condition
                  </label>
                  <div className="flex gap-2 flex-wrap">
                    {['Excellent', 'Good', 'Fair', 'Poor'].map((condition) => (
                      <Button
                        key={condition}
                        size="sm"
                        onClick={() => setListingData({ ...listingData, condition })}
                        style={{
                          backgroundColor: listingData.condition === condition 
                            ? jade 
                            : isDarkMode ? '#262626' : '#f5f5f5',
                          color: listingData.condition === condition 
                            ? '#ffffff' 
                            : isDarkMode ? '#ffffff' : '#1a1a1a',
                          border: `1px solid ${listingData.condition === condition ? jade : isDarkMode ? '#404040' : '#d0d0d0'}`
                        }}
                      >
                        {condition}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Certified Listing Section */}
                <div className="space-y-3 p-4 rounded-lg" style={{ 
                  backgroundColor: listingData.isCertified 
                    ? `${jade}15` 
                    : isDarkMode ? '#262626' : '#f5f5f5',
                  border: `2px solid ${listingData.isCertified ? jade : 'transparent'}`
                }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5" style={{ color: listingData.isCertified ? jade : gold }} />
                      <span className="font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                        Certified Listing
                      </span>
                      {listingData.isCertified && (
                        <Badge style={{ backgroundColor: jade, color: '#ffffff' }}>
                          <BadgeCheck className="w-3 h-3 mr-1" />
                          Boosted
                        </Badge>
                      )}
                    </div>
                  </div>
                  <p className="text-xs" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                    <strong>Optional:</strong> Add a Carfax report AND a provincial vehicle inspection to get your listing certified and boosted to the top of search results. You can publish without certification.
                  </p>

                  {/* Carfax */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="hasCarfax"
                        checked={listingData.hasCarfax}
                        onChange={(e) => {
                          const hasCarfax = e.target.checked;
                          const isCertified = hasCarfax && listingData.hasInspection;
                          setListingData({ ...listingData, hasCarfax, isCertified });
                        }}
                        className="w-4 h-4 rounded"
                        style={{ accentColor: jade }}
                      />
                      <label htmlFor="hasCarfax" className="text-sm font-medium flex items-center gap-2" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                        <FileCheck className="w-4 h-4" style={{ color: listingData.hasCarfax ? jade : isDarkMode ? '#a3a3a3' : '#737373' }} />
                        Carfax Report
                      </label>
                    </div>
                    {listingData.hasCarfax && (
                      <Input
                        placeholder="Paste Carfax report URL"
                        value={listingData.carfaxUrl}
                        onChange={(e) => setListingData({ ...listingData, carfaxUrl: e.target.value })}
                        className="text-sm"
                        style={{
                          backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
                          borderColor: isDarkMode ? '#404040' : '#d0d0d0',
                          color: isDarkMode ? '#ffffff' : '#1a1a1a'
                        }}
                      />
                    )}
                  </div>

                  {/* Provincial Inspection */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="hasInspection"
                        checked={listingData.hasInspection}
                        onChange={(e) => {
                          const hasInspection = e.target.checked;
                          const isCertified = listingData.hasCarfax && hasInspection;
                          setListingData({ ...listingData, hasInspection, isCertified });
                        }}
                        className="w-4 h-4 rounded"
                        style={{ accentColor: jade }}
                      />
                      <label htmlFor="hasInspection" className="text-sm font-medium flex items-center gap-2" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                        <FileCheck className="w-4 h-4" style={{ color: listingData.hasInspection ? jade : isDarkMode ? '#a3a3a3' : '#737373' }} />
                        Provincial Vehicle Inspection
                      </label>
                    </div>
                    {listingData.hasInspection && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={listingData.inspectionProvince}
                            onChange={(e) => setListingData({ ...listingData, inspectionProvince: e.target.value })}
                            className="text-sm rounded-md px-3 py-2"
                            style={{
                              backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
                              borderColor: isDarkMode ? '#404040' : '#d0d0d0',
                              color: isDarkMode ? '#ffffff' : '#1a1a1a',
                              border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`
                            }}
                          >
                            <option value="">Select Province</option>
                            <option value="AB">Alberta</option>
                            <option value="BC">British Columbia</option>
                            <option value="MB">Manitoba</option>
                            <option value="NB">New Brunswick</option>
                            <option value="NL">Newfoundland</option>
                            <option value="NS">Nova Scotia</option>
                            <option value="ON">Ontario</option>
                            <option value="PE">Prince Edward Island</option>
                            <option value="QC">Quebec</option>
                            <option value="SK">Saskatchewan</option>
                          </select>
                          <Input
                            type="date"
                            value={listingData.inspectionDate}
                            onChange={(e) => setListingData({ ...listingData, inspectionDate: e.target.value })}
                            className="text-sm"
                            style={{
                              backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
                              borderColor: isDarkMode ? '#404040' : '#d0d0d0',
                              color: isDarkMode ? '#ffffff' : '#1a1a1a'
                            }}
                          />
                        </div>
                        
                        {/* Document Upload */}
                        <div className="space-y-2">
                          <label className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                            Upload Inspection Document (PDF, JPG, PNG)
                          </label>
                          <div className="flex items-center gap-2">
                            <input
                              type="file"
                              id="inspectionDocument"
                              accept=".pdf,.jpg,.jpeg,.png"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  setListingData({ 
                                    ...listingData, 
                                    inspectionDocument: file,
                                    inspectionDocumentName: file.name,
                                    verificationStatus: "pending"
                                  });
                                }
                              }}
                            />
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => document.getElementById('inspectionDocument')?.click()}
                              className="flex items-center gap-2"
                              style={{
                                backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
                                borderColor: listingData.inspectionDocumentName ? jade : isDarkMode ? '#404040' : '#d0d0d0',
                                color: isDarkMode ? '#ffffff' : '#1a1a1a'
                              }}
                            >
                              <Upload className="w-4 h-4" />
                              {listingData.inspectionDocumentName ? 'Change Document' : 'Upload Document'}
                            </Button>
                            {listingData.inspectionDocumentName && (
                              <span className="text-xs truncate max-w-[150px]" style={{ color: jade }}>
                                {listingData.inspectionDocumentName}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {listingData.isCertified && listingData.inspectionDocumentName && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 p-3 rounded-md" style={{ backgroundColor: `${gold}15`, border: `1px solid ${gold}40` }}>
                        <Clock className="w-5 h-5" style={{ color: gold }} />
                        <div>
                          <span className="text-sm font-medium block" style={{ color: gold }}>
                            Verification Required
                          </span>
                          <span className="text-xs" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                            Your listing will be reviewed within 24 hours before going live. We'll verify your inspection document to ensure authenticity.
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded-md" style={{ backgroundColor: `${jade}20` }}>
                        <BadgeCheck className="w-5 h-5" style={{ color: jade }} />
                        <span className="text-sm font-medium" style={{ color: jade }}>
                          Once verified, your listing will be certified and boosted!
                        </span>
                      </div>
                    </div>
                  )}
                  
                  {listingData.isCertified && !listingData.inspectionDocumentName && (
                    <div className="flex items-center gap-2 p-2 rounded-md" style={{ backgroundColor: `${gold}15`, border: `1px solid ${gold}40` }}>
                      <Upload className="w-5 h-5" style={{ color: gold }} />
                      <span className="text-sm font-medium" style={{ color: gold }}>
                        Upload your inspection document to complete certification
                      </span>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                    Description
                  </label>
                  <Textarea
                    placeholder="Describe your car's features, history, and any modifications..."
                    value={listingData.description}
                    onChange={(e) => setListingData({ ...listingData, description: e.target.value })}
                    rows={4}
                    style={{
                      backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                      borderColor: isDarkMode ? '#404040' : '#d0d0d0',
                      color: isDarkMode ? '#ffffff' : '#1a1a1a'
                    }}
                  />
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                    Location
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }} />
                    <Input
                      placeholder="City, State"
                      value={listingData.location}
                      onChange={(e) => setListingData({ ...listingData, location: e.target.value })}
                      className="pl-9"
                      style={{
                        backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                        borderColor: isDarkMode ? '#404040' : '#d0d0d0',
                        color: isDarkMode ? '#ffffff' : '#1a1a1a'
                      }}
                    />
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                      Phone
                    </label>
                    <Input
                      placeholder="(555) 123-4567"
                      value={listingData.contactPhone}
                      onChange={(e) => setListingData({ ...listingData, contactPhone: e.target.value })}
                      style={{
                        backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                        borderColor: isDarkMode ? '#404040' : '#d0d0d0',
                        color: isDarkMode ? '#ffffff' : '#1a1a1a'
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                      Email
                    </label>
                    <Input
                      placeholder="email@example.com"
                      value={listingData.contactEmail}
                      onChange={(e) => setListingData({ ...listingData, contactEmail: e.target.value })}
                      style={{
                        backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                        borderColor: isDarkMode ? '#404040' : '#d0d0d0',
                        color: isDarkMode ? '#ffffff' : '#1a1a1a'
                      }}
                    />
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <label className="text-sm font-medium" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                    Key Features
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Leather Seats', 'Sunroof', 'Navigation', 'Backup Camera', 'Bluetooth', 'Heated Seats', 'Apple CarPlay', 'Low Miles', 'One Owner', 'Clean Title'].map((feature) => (
                      <Button
                        key={feature}
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const features = listingData.features.includes(feature)
                            ? listingData.features.filter(f => f !== feature)
                            : [...listingData.features, feature];
                          setListingData({ ...listingData, features });
                        }}
                        className="text-xs"
                        style={{
                          backgroundColor: listingData.features.includes(feature) 
                            ? `${jade}20` 
                            : 'transparent',
                          borderColor: listingData.features.includes(feature) ? jade : isDarkMode ? '#404040' : '#d0d0d0',
                          color: listingData.features.includes(feature) ? jade : isDarkMode ? '#ffffff' : '#1a1a1a'
                        }}
                      >
                        {feature}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => setShowListCarDialog(false)}
                    className="flex-1"
                    style={{
                      backgroundColor: isDarkMode ? '#2d2d2d' : '#f5f5f5',
                      border: `1px solid ${isDarkMode ? '#404040' : '#d0d0d0'}`,
                      color: isDarkMode ? '#ffffff' : '#1a1a1a'
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      // Update the car in inventory with verification status
                      const verificationStatus = listingData.isCertified && listingData.inspectionDocumentName ? "pending" : "none";
                      setMyCarInventory(myCarInventory.map(c => 
                        c.id === listingCarId ? { ...c, verificationStatus, isCertified: listingData.isCertified } : c
                      ));
                      
                      // Show appropriate message
                      if (verificationStatus === "pending") {
                        alert(`Listing created for ${carToList.year} ${carToList.make} ${carToList.model}!\n\n⏳ VERIFICATION PENDING\nYour listing will be reviewed within 24 hours.\n\nOnce verified, your listing will be:\n✅ Certified and boosted to the top of search results\n✅ Marked with a verified badge\n✅ More visible to potential buyers\n\nAsking Price: $${parseInt(listingData.askingPrice).toLocaleString()}\nCondition: ${listingData.condition}`);
                      } else {
                        alert(`Listing created for ${carToList.year} ${carToList.make} ${carToList.model}!\n\nAsking Price: $${parseInt(listingData.askingPrice).toLocaleString()}\nCondition: ${listingData.condition}\nPhotos: ${listingData.photos.length}\nFeatures: ${listingData.features.join(', ')}\n\n${listingData.isCertified ? '⚠️ Upload inspection document to complete certification' : '⚠️ Not certified - Add Carfax + Inspection to boost your listing'}`);
                      }
                      setShowListCarDialog(false);
                    }}
                    disabled={!listingData.askingPrice}
                    className="flex-1"
                    style={{
                      background: listingData.askingPrice 
                        ? `linear-gradient(135deg, ${gold} 0%, #e6c200 100%)`
                        : isDarkMode ? '#2d2d2d' : '#e5e5e5',
                      color: listingData.askingPrice ? '#1a1a1a' : '#888888',
                      border: 'none'
                    }}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {listingData.isCertified && listingData.inspectionDocumentName ? 'Submit for Verification' : 'Publish Listing'}
                  </Button>
                </div>
              </div>
            );
          })()}
        </DialogContent>
      </Dialog>

    </>
  );
}

export default Home
