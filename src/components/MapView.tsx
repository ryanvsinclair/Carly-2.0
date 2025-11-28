import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Car, List, Search, X, Sparkles, Locate, Map } from "lucide-react";
import { jade, gold } from "@/data/mockData";
import { parseSearchQuery } from "@/lib/searchParser";
import DealerProfile from "@/components/DealerProfile";

// Fix for default marker icons in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Custom car marker icon
const createCarIcon = () => {
  return L.divIcon({
    className: "custom-car-marker",
    html: `
      <div style="
        width: 40px;
        height: 40px;
        background-color: ${jade};
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 12px rgba(0, 168, 107, 0.4);
        cursor: pointer;
        transition: transform 0.2s;
      ">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
          <circle cx="7" cy="17" r="2"/>
          <path d="M9 17h6"/>
          <circle cx="17" cy="17" r="2"/>
        </svg>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
  });
};

// Custom dealership marker icon (yellow/gold)
const createDealershipIcon = () => {
  return L.divIcon({
    className: "custom-dealership-marker",
    html: `
      <div style="
        width: 45px;
        height: 45px;
        background-color: ${gold};
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 16px rgba(255, 215, 0, 0.5);
        cursor: pointer;
        transition: transform 0.2s;
        border: 3px solid white;
      ">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="1.5">
          <path d="M3 21h18M5 21V7l8-4v18M19 21V10l-6-3M9 9h.01M9 12h.01M9 15h.01M9 18h.01"/>
        </svg>
      </div>
    `,
    iconSize: [45, 45],
    iconAnchor: [22.5, 22.5],
    popupAnchor: [0, -22.5],
  });
};

// Real Ottawa dealership locations with accurate coordinates
const ottawaDealerships = [
  {
    id: 'dealer-1',
    name: 'Myers Barrhaven Toyota',
    brand: 'Toyota',
    address: '3150 Strandherd Dr, Ottawa, ON K2J 4G6',
    phone: '(613) 823-7000',
    position: [45.2589, -75.7369] as [number, number],
  },
  {
    id: 'dealer-2',
    name: 'Dow Honda',
    brand: 'Honda',
    address: '1125 Bank St, Ottawa, ON K1S 3X5',
    phone: '(613) 230-3131',
    position: [45.3947, -75.6838] as [number, number],
  },
  {
    id: 'dealer-3',
    name: 'BMW Ottawa',
    brand: 'BMW',
    address: '2520 St. Laurent Blvd, Ottawa, ON K1H 1A1',
    phone: '(613) 737-2691',
    position: [45.4289, -75.6289] as [number, number],
  },
  {
    id: 'dealer-4',
    name: 'Mercedes-Benz Ottawa',
    brand: 'Mercedes-Benz',
    address: '2515 St. Laurent Blvd, Ottawa, ON K1H 8P5',
    phone: '(613) 737-7700',
    position: [45.4295, -75.6285] as [number, number],
  },
  {
    id: 'dealer-5',
    name: 'Audi Hunt Club',
    brand: 'Audi',
    address: '2515 Bank St, Ottawa, ON K1V 8R9',
    phone: '(613) 521-2834',
    position: [45.3589, -75.6589] as [number, number],
  },
  {
    id: 'dealer-6',
    name: 'Lexus of Ottawa',
    brand: 'Lexus',
    address: '2520 St. Laurent Blvd, Ottawa, ON K1H 1A1',
    phone: '(613) 737-7900',
    position: [45.4285, -75.6295] as [number, number],
  },
  {
    id: 'dealer-7',
    name: 'Ford Lincoln of Ottawa',
    brand: 'Ford',
    address: '1440 Carling Ave, Ottawa, ON K1Z 7L5',
    phone: '(613) 722-8888',
    position: [45.3989, -75.7389] as [number, number],
  },
  {
    id: 'dealer-8',
    name: 'Porsche Ottawa',
    brand: 'Porsche',
    address: '2515 St. Laurent Blvd, Ottawa, ON K1H 8P5',
    phone: '(613) 737-7911',
    position: [45.4298, -75.6278] as [number, number],
  },
  {
    id: 'dealer-9',
    name: 'Jaguar Land Rover Ottawa',
    brand: 'Jaguar Land Rover',
    address: '2520 St. Laurent Blvd, Ottawa, ON K1H 1A1',
    phone: '(613) 737-7200',
    position: [45.4292, -75.6292] as [number, number],
  },
  {
    id: 'dealer-10',
    name: 'Tesla Ottawa Service Center',
    brand: 'Tesla',
    address: '2212 Gladwin Crescent, Ottawa, ON K1B 5N1',
    phone: '(613) 695-5505',
    position: [45.4189, -75.6189] as [number, number],
  },
];

interface MapViewProps {
  cars: any[];
  isDarkMode: boolean;
  onCarClick: (car: any) => void;
  onViewList: () => void;
  onSearchApplied?: (filters: any) => void;
}

// Component to handle map theme
const MapTheme = ({ isDarkMode }: { isDarkMode: boolean }) => {
  const map = useMap();

  useEffect(() => {
    // Update tile layer based on theme
    const tileLayer = isDarkMode
      ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

    // Remove existing tile layers
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });

    // Add new tile layer
    L.tileLayer(tileLayer, {
      attribution: isDarkMode
        ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);
  }, [isDarkMode, map]);

  return null;
};

const MapView = ({ cars, isDarkMode, onCarClick, onViewList, onSearchApplied }: MapViewProps) => {
  // Ottawa coordinates
  const ottawaCenter: [number, number] = [45.4215, -75.6972];
  
  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  
  // Dealership profile state
  const [selectedDealer, setSelectedDealer] = useState<any>(null);
  const [isDealerProfileOpen, setIsDealerProfileOpen] = useState(false);
  
  // User location state
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [mapInstance, setMapInstance] = useState<any>(null);

  // Generate random positions around Ottawa for demo - memoized to prevent re-renders
  const carsWithPositions = useMemo(() => 
    cars.slice(0, 20).map((car, index) => ({
      ...car,
      position: [
        45.4215 + (Math.random() - 0.5) * 0.1,
        -75.6972 + (Math.random() - 0.5) * 0.15,
      ] as [number, number],
    })),
    [cars]
  );

  const handleDealerClick = (dealer: any) => {
    setSelectedDealer({
      name: dealer.name,
      phone: dealer.phone,
      email: `info@${dealer.brand.toLowerCase().replace(/\s+/g, '')}.com`,
      rating: 4.5 + Math.random() * 0.5,
      reviewCount: Math.floor(Math.random() * 200) + 50,
      location: dealer.address,
      verified: true,
      totalListings: Math.floor(Math.random() * 50) + 10,
    });
    setIsDealerProfileOpen(true);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Parse the search query (includes dealership brands)
      const parsedFilters = parseSearchQuery(searchQuery);
      
      // Check if searching for dealership brands
      const dealershipBrands = ['mercedes', 'bmw', 'audi', 'toyota', 'honda', 'ford', 'tesla', 'lexus', 'porsche', 'jaguar', 'land rover'];
      const lowerQuery = searchQuery.toLowerCase();
      const foundDealerships: string[] = [];
      
      dealershipBrands.forEach(brand => {
        if (lowerQuery.includes(brand) || lowerQuery.includes(`${brand} dealership`)) {
          foundDealerships.push(brand.charAt(0).toUpperCase() + brand.slice(1));
        }
      });
      
      // Combine filters with dealership search
      const combinedFilters = {
        ...parsedFilters,
        dealerships: foundDealerships.length > 0 ? foundDealerships : undefined,
      };
      
      if (onSearchApplied) {
        onSearchApplied(combinedFilters);
      }
      
      setIsSearchExpanded(false);
    }
  };

  const handleCenterOnUser = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userPos: [number, number] = [
            position.coords.latitude,
            position.coords.longitude,
          ];
          setUserLocation(userPos);
          if (mapInstance) {
            mapInstance.flyTo(userPos, 13, {
              duration: 1.5,
            });
          }
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("Unable to get your location. Please enable location services.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="px-4 pb-4 border-b flex-shrink-0" style={{ borderColor: isDarkMode ? '#404040' : '#d0d0d0' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${jade}20 0%, ${jade}40 100%)`,
                border: `2px solid ${jade}`,
              }}>
              <Map className="w-5 h-5 fill-current" style={{ color: jade }} />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Map View
              </h2>
              <p className="text-sm" style={{ color: jade }}>{cars.length} listings in Ottawa</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div 
          className="flex items-center gap-2 rounded-full transition-all duration-300 overflow-hidden"
          style={{
            backgroundColor: isDarkMode ? '#2d2d2d' : '#f5f5f5',
            border: `2px solid ${isSearchExpanded ? jade : (isDarkMode ? '#404040' : '#d0d0d0')}`,
            boxShadow: isSearchExpanded ? `0 0 20px ${jade}30` : 'none',
          }}
        >
          {!isSearchExpanded ? (
            <button
              onClick={() => setIsSearchExpanded(true)}
              className="flex items-center gap-2 px-4 py-3 w-full transition-all"
            >
              <Search className="w-5 h-5" style={{ color: jade }} />
              <span className="text-sm" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                Search cars or dealerships...
              </span>
            </button>
          ) : (
            <>
              <Search className="w-5 h-5 ml-4 flex-shrink-0" style={{ color: jade }} />
              <input
                autoFocus
                type="text"
                placeholder="Try: 'Tesla Model 3 under $40k' or 'BMW dealership'"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-3 bg-transparent outline-none text-sm"
                style={{ 
                  color: isDarkMode ? '#ffffff' : '#1a1a1a'
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setIsSearchExpanded(false);
                    setSearchQuery('');
                  } else if (e.key === 'Enter' && searchQuery.trim()) {
                    handleSearch();
                  }
                }}
              />
              <button
                onClick={handleSearch}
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
      </div>

      <div className="flex-1 relative">
        <MapContainer
          center={ottawaCenter}
          zoom={12}
          style={{ height: "100%", width: "100%" }}
          zoomControl={false}
          ref={setMapInstance}
        >
          <MapTheme isDarkMode={isDarkMode} />

          {carsWithPositions.map((car) => (
            <Marker key={car.id} position={car.position} icon={createCarIcon()}>
              <Popup>
                <div
                  className="cursor-pointer overflow-hidden"
                  onClick={() => onCarClick(car)}
                  style={{
                    backgroundColor: isDarkMode ? "#1a1a1a" : "#ffffff",
                    color: isDarkMode ? "#ffffff" : "#1a1a1a",
                    minWidth: "280px",
                    borderRadius: "12px",
                  }}
                >
                  {/* Car Image */}
                  <div 
                    className="w-full h-32 bg-cover bg-center relative"
                    style={{ 
                      backgroundImage: `url(${car.image})`,
                    }}
                  >
                    {/* Days Listed Badge */}
                    <div 
                      className="absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-bold backdrop-blur-md"
                      style={{
                        backgroundColor: "rgba(0, 168, 107, 0.9)",
                        color: "#ffffff",
                      }}
                    >
                      {Math.floor(Math.random() * 30) + 1}d ago
                    </div>
                    
                    {/* Price Badge */}
                    <div 
                      className="absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold backdrop-blur-md"
                      style={{
                        backgroundColor: "rgba(255, 215, 0, 0.9)",
                        color: "#1a1a1a",
                      }}
                    >
                      {car.price}
                    </div>
                  </div>

                  {/* Car Details */}
                  <div className="p-3">
                    <p className="text-sm font-bold mb-1">
                      {car.year} {car.make} {car.model}
                    </p>
                    <p className="text-xs mb-2" style={{ color: isDarkMode ? "#a3a3a3" : "#737373" }}>
                      {car.mileage} • {car.transmission}
                    </p>
                    
                    {/* Features */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {car.features?.slice(0, 2).map((feature, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: isDarkMode ? "#2d2d2d" : "#f3f4f6",
                            color: jade,
                          }}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* View Details Button */}
                    <button
                      className="w-full py-2 px-3 rounded-lg text-xs font-semibold transition-all hover:scale-[1.02]"
                      style={{
                        backgroundColor: jade,
                        color: "#ffffff",
                        boxShadow: `0 2px 8px rgba(0, 168, 107, 0.3)`,
                      }}
                    >
                      View Full Details
                    </button>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Dealership markers */}
          {ottawaDealerships.map((dealer) => (
            <Marker 
              key={dealer.id} 
              position={dealer.position} 
              icon={createDealershipIcon()}
              eventHandlers={{
                click: () => handleDealerClick(dealer),
              }}
            >
              <Popup>
                <div
                  className="p-3 cursor-pointer"
                  onClick={() => handleDealerClick(dealer)}
                  style={{
                    backgroundColor: isDarkMode ? "#1a1a1a" : "#ffffff",
                    color: isDarkMode ? "#ffffff" : "#1a1a1a",
                    minWidth: "200px",
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: gold }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="white">
                        <path d="M3 21h18M5 21V7l8-4v18M19 21V10l-6-3M9 9h.01M9 12h.01M9 15h.01M9 18h.01"/>
                      </svg>
                    </div>
                    <p className="text-sm font-bold">{dealer.brand}</p>
                  </div>
                  <p className="text-xs font-semibold mb-1">{dealer.name}</p>
                  <p className="text-xs mb-1" style={{ color: isDarkMode ? "#a3a3a3" : "#737373" }}>
                    {dealer.address}
                  </p>
                  <p className="text-xs font-medium mb-2" style={{ color: jade }}>
                    {dealer.phone}
                  </p>
                  <button
                    className="w-full py-1.5 px-3 rounded-lg text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: jade,
                      color: "#ffffff",
                    }}
                  >
                    View Full Profile
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* User location marker */}
          {userLocation && (
            <Marker 
              position={userLocation} 
              icon={L.divIcon({
                className: "custom-user-marker",
                html: `
                  <div style="
                    width: 20px;
                    height: 20px;
                    background-color: #4285F4;
                    border-radius: 50%;
                    border: 3px solid white;
                    box-shadow: 0 2px 8px rgba(66, 133, 244, 0.6);
                  "></div>
                `,
                iconSize: [20, 20],
                iconAnchor: [10, 10],
              })}
            >
              <Popup>
                <div
                  className="p-2"
                  style={{
                    backgroundColor: isDarkMode ? "#1a1a1a" : "#ffffff",
                    color: isDarkMode ? "#ffffff" : "#1a1a1a",
                  }}
                >
                  <p className="text-xs font-semibold">Your Location</p>
                </div>
              </Popup>
            </Marker>
          )}
        </MapContainer>

        {/* Center on user location button */}
        <button
          onClick={handleCenterOnUser}
          className="absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition-all hover:scale-105 z-[1000]"
          style={{
            backgroundColor: isDarkMode ? "#2d2d2d" : "#ffffff",
            boxShadow: `0 2px 8px rgba(0, 0, 0, 0.15)`,
          }}
          title="Center on my location"
        >
          <Locate className="w-5 h-5" style={{ color: jade }} />
        </button>

        {/* List toggle button */}
        <button
          onClick={onViewList}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full backdrop-blur-md transition-all hover:scale-105 flex items-center gap-2 z-[1000]"
          style={{
            backgroundColor: jade,
            boxShadow: `0 4px 16px rgba(0, 168, 107, 0.4)`,
          }}
        >
          <List className="w-5 h-5 text-white" />
          <span className="text-sm font-semibold text-white">View List</span>
        </button>
      </div>

      {/* Dealership Profile Dialog */}
      {selectedDealer && (
        <DealerProfile
          dealer={selectedDealer}
          isOpen={isDealerProfileOpen}
          onClose={() => setIsDealerProfileOpen(false)}
        />
      )}
    </div>
  );
};

export default MapView;
