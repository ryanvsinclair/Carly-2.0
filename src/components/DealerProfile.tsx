import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Star, MapPin, Phone, Mail, Car, ExternalLink, Upload, CheckCircle, AlertCircle, List, ArrowLeft, Search, Check, Heart, Calendar, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";

const jade = "#00A86B";
const gold = "#FFD700";

interface DealerProfileProps {
  dealer: {
    name: string;
    phone: string;
    email: string;
    rating?: number;
    reviewCount?: number;
    location?: string;
    verified?: boolean;
    totalListings?: number;
  };
  isOpen: boolean;
  onClose: () => void;
  showInventoryManagement?: boolean;
  dealerInventory?: Array<{
    id: number;
    make: string;
    model: string;
    year: number;
    price: string;
    mileage: string;
    image: string;
    description?: string;
    vin?: string;
    status?: "available" | "pending" | "sold";
    [key: string]: any;
  }>;
  onInventoryUpdate?: (inventory: any[]) => void;
  onPublishListings?: (publishedCars: any[]) => void;
  showLikes?: boolean;
  showAppointments?: boolean;
  showAnalytics?: boolean;
}

const DealerProfile = ({ 
  dealer, 
  isOpen, 
  onClose, 
  showInventoryManagement = false,
  dealerInventory = [],
  onInventoryUpdate,
  onPublishListings,
  showLikes = true,
  showAppointments = true,
  showAnalytics = true
}: DealerProfileProps) => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{
    success: boolean;
    message: string;
    count?: number;
  } | null>(null);
  const [inventoryView, setInventoryView] = useState<"management" | "listings">("management");
  const [selectedVehicles, setSelectedVehicles] = useState<Set<number>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [editingVehicle, setEditingVehicle] = useState<typeof dealerInventory[0] | null>(null);
  const [vehicleUpdates, setVehicleUpdates] = useState<Map<number, Partial<typeof dealerInventory[0]>>>(new Map());
  const [publishedAll, setPublishedAll] = useState(false);
  const [publishedSelected, setPublishedSelected] = useState(false);
  const [publishedVehicles, setPublishedVehicles] = useState<Set<number>>(new Set());

  // Reset view when dialog closes
  useEffect(() => {
    if (!isOpen) {
      setInventoryView("management");
      setUploadStatus(null);
      setSelectedVehicles(new Set());
      setSearchQuery("");
      setEditingVehicle(null);
      setPublishedAll(false);
      setPublishedSelected(false);
      setPublishedVehicles(new Set());
    }
  }, [isOpen]);

  const handleToggleVehicle = (vehicleId: number) => {
    setSelectedVehicles(prev => {
      const newSet = new Set(prev);
      if (newSet.has(vehicleId)) {
        newSet.delete(vehicleId);
      } else {
        newSet.add(vehicleId);
      }
      return newSet;
    });
  };

  // Get merged vehicle data with updates
  const getMergedVehicle = (vehicle: typeof dealerInventory[0]) => {
    const updates = vehicleUpdates.get(vehicle.id);
    return updates ? { ...vehicle, ...updates } : vehicle;
  };

  const handlePublishSelected = () => {
    if (selectedVehicles.size === 0) {
      toast({
        title: "No vehicles selected",
        description: "Please select at least one vehicle to publish.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Publishing vehicles",
      description: `${selectedVehicles.size} vehicle(s) are being published...`,
    });

    // Get the selected vehicles with their updates
    const selectedCars = dealerInventory
      .filter(vehicle => selectedVehicles.has(vehicle.id))
      .map(vehicle => getMergedVehicle(vehicle))
      .filter(vehicle => !vehicle.status || vehicle.status === "available");

    // Publish to explore page
    if (onPublishListings && selectedCars.length > 0) {
      onPublishListings(selectedCars);
    }

    setTimeout(() => {
      if (selectedCars.length === 0) {
        toast({
          title: "No vehicles published",
          description: "Selected vehicles are not available for publishing (may be pending or sold).",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Success",
          description: `${selectedCars.length} vehicle(s) published successfully to the explore page!`,
        });
        setPublishedSelected(true);
        // Mark selected vehicles as published
        setPublishedVehicles(prev => {
          const newSet = new Set(prev);
          selectedCars.forEach(car => newSet.add(car.id));
          return newSet;
        });
      }
      setSelectedVehicles(new Set());
    }, 1000);
  };

  const handlePublishAll = () => {
    toast({
      title: "Publishing all vehicles",
      description: `${dealerInventory.length} vehicle(s) are being published...`,
    });

    // Get all vehicles with their updates, only publish available ones
    const availableVehicles = dealerInventory
      .map(vehicle => getMergedVehicle(vehicle))
      .filter(vehicle => !vehicle.status || vehicle.status === "available");

    // Publish to explore page
    if (onPublishListings && availableVehicles.length > 0) {
      onPublishListings(availableVehicles);
    }

    setTimeout(() => {
      if (availableVehicles.length === 0) {
        toast({
          title: "No vehicles published",
          description: "No available vehicles to publish. Check that vehicles are marked as 'Available'.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Success",
          description: `${availableVehicles.length} vehicle(s) published successfully to the explore page!`,
        });
        setPublishedAll(true);
        // Mark all available vehicles as published
        setPublishedVehicles(prev => {
          const newSet = new Set(prev);
          availableVehicles.forEach(car => newSet.add(car.id));
          return newSet;
        });
      }
    }, 1000);
  };

  const handleSaveVehicle = () => {
    if (!editingVehicle) return;

    // Save the updates to state
    setVehicleUpdates(prev => {
      const newMap = new Map(prev);
      newMap.set(editingVehicle.id, editingVehicle);
      return newMap;
    });

    toast({
      title: "Vehicle updated",
      description: `${editingVehicle.year} ${editingVehicle.make} ${editingVehicle.model} has been updated successfully.`,
    });

    setEditingVehicle(null);
  };

  // Mock data for reviews and other listings
  const reviews = [
    {
      id: 1,
      author: "John D.",
      rating: 5,
      date: "2 weeks ago",
      comment: "Excellent service! The car was exactly as described and the team was very professional.",
    },
    {
      id: 2,
      author: "Sarah M.",
      rating: 5,
      date: "1 month ago",
      comment: "Great experience from start to finish. Highly recommend this dealer!",
    },
    {
      id: 3,
      author: "Mike R.",
      rating: 4,
      date: "2 months ago",
      comment: "Good selection of vehicles and fair pricing. Would buy from them again.",
    },
  ];

  // Filter inventory based on search query
  const filteredInventory = dealerInventory.filter((vehicle) => {
    const query = searchQuery.toLowerCase();
    return (
      vehicle.make.toLowerCase().includes(query) ||
      vehicle.model.toLowerCase().includes(query) ||
      vehicle.year.toString().includes(query) ||
      vehicle.price.toLowerCase().includes(query) ||
      (vehicle.vin && vehicle.vin.toLowerCase().includes(query))
    );
  });

  const otherListings = [
    {
      id: 101,
      make: "BMW",
      model: "X5",
      year: 2023,
      price: "$65,900",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&q=80",
    },
    {
      id: 102,
      make: "Mercedes",
      model: "E-Class",
      year: 2024,
      price: "$72,500",
      image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&q=80",
    },
    {
      id: 103,
      make: "Audi",
      model: "Q7",
      year: 2023,
      price: "$68,200",
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&q=80",
    },
  ];

  const rating = dealer.rating || 4.8;
  const reviewCount = dealer.reviewCount || 127;
  const totalListings = dealer.totalListings || 24;

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    const allowedExtensions = ['xml', 'csv', 'json'];

    if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a XML, CSV, or JSON file.",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    setUploadStatus(null);

    try {
      const fileContent = await file.text();
      let parsedData: any[] = [];

      // Parse based on file type
      if (fileExtension === 'json') {
        parsedData = JSON.parse(fileContent);
      } else if (fileExtension === 'csv') {
        // Simple CSV parser
        const lines = fileContent.split('\n');
        const headers = lines[0].split(',').map(h => h.trim());
        parsedData = lines.slice(1).filter(line => line.trim()).map(line => {
          const values = line.split(',');
          const obj: any = {};
          headers.forEach((header, index) => {
            obj[header] = values[index]?.trim();
          });
          return obj;
        });
      } else if (fileExtension === 'xml') {
        // Basic XML parsing (in production, use a proper XML parser)
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(fileContent, "text/xml");
        const vehicles = xmlDoc.getElementsByTagName('vehicle');
        parsedData = Array.from(vehicles).map(vehicle => {
          const obj: any = {};
          Array.from(vehicle.children).forEach(child => {
            obj[child.tagName] = child.textContent;
          });
          return obj;
        });
      }

      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Transform parsed data to match inventory format
      const newInventory = parsedData.map((item, index) => ({
        id: Date.now() + index,
        make: item.make || item.Make || "",
        model: item.model || item.Model || "",
        year: parseInt(item.year || item.Year || "0"),
        price: item.price || item.Price || "$0",
        mileage: item.mileage || item.Mileage || "0 km",
        image: item.image || item.Image || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
        description: item.description || item.Description || "",
        vin: item.vin || item.VIN || "",
        ...item
      }));

      // Update inventory
      if (onInventoryUpdate) {
        onInventoryUpdate([...dealerInventory, ...newInventory]);
      }

      setUploadStatus({
        success: true,
        message: "Inventory uploaded successfully!",
        count: parsedData.length,
      });

      toast({
        title: "Upload successful",
        description: `${parsedData.length} vehicles added to your inventory.`,
      });


    } catch (error) {
      setUploadStatus({
        success: false,
        message: "Failed to parse file. Please check the format.",
      });

      toast({
        title: "Upload failed",
        description: "There was an error processing your file.",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-neutral-900 border-neutral-800 text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-3">
            {dealer.name}
            {dealer.verified && (
              <Badge
                className="text-xs"
                style={{
                  backgroundColor: jade,
                  color: "#000",
                }}
              >
                Verified Dealer
              </Badge>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Inventory Management - Only for dealer portal */}
          {showInventoryManagement ? (
            <>
              {inventoryView === "management" ? (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Inventory Management</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* View Listings Button */}
                  <div className="p-4 rounded-lg bg-neutral-800/50 border border-neutral-700">
                    <h4 className="text-sm font-semibold mb-2">View Listings</h4>
                    <p className="text-xs text-neutral-400 mb-4">
                      Browse and manage your individual vehicle listings
                    </p>
                    <Button
                      onClick={() => setInventoryView("listings")}
                      className="w-full"
                      style={{
                        backgroundColor: gold,
                        color: "#000",
                      }}
                    >
                      <List className="w-4 h-4 mr-2" />
                      View All Listings
                    </Button>
                  </div>

                  {/* Upload Inventory Button */}
                  <div className="p-4 rounded-lg bg-neutral-800/50 border border-neutral-700">
                    <h4 className="text-sm font-semibold mb-2">Bulk Upload</h4>
                    <p className="text-xs text-neutral-400 mb-4">
                      Upload entire inventory via XML, CSV, or JSON
                    </p>
                    
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".xml,.csv,.json"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="inventory-upload"
                    />
                    
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="w-full"
                      style={{
                        backgroundColor: jade,
                        color: "#fff",
                      }}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      {isUploading ? "Uploading..." : "Upload File"}
                    </Button>
                  </div>
                </div>

                {uploadStatus && (
                  <div
                    className={`p-3 rounded-lg flex items-start gap-2 ${
                      uploadStatus.success
                        ? "bg-green-900/30 border border-green-700"
                        : "bg-red-900/30 border border-red-700"
                    }`}
                  >
                    {uploadStatus.success ? (
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-sm font-semibold">
                        {uploadStatus.message}
                      </p>
                      {uploadStatus.count && (
                        <p className="text-xs text-neutral-400 mt-1">
                          {uploadStatus.count} vehicles processed
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
              ) : (
                // Listings View
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Your Inventory ({dealerInventory.length})</h3>
                    <div className="flex items-center gap-2">
                      {selectedVehicles.size === 0 ? (
                        <Button
                          onClick={handlePublishAll}
                          disabled={dealerInventory.length === 0 || publishedAll}
                          size="sm"
                          style={{
                            backgroundColor: publishedAll ? "#00A86B" : (dealerInventory.length > 0 ? gold : "#666"),
                            color: publishedAll ? "#fff" : (dealerInventory.length > 0 ? "#000" : "#999"),
                          }}
                        >
                          {publishedAll ? "Published!" : `Publish All (${dealerInventory.length})`}
                        </Button>
                      ) : (
                        <Button
                          onClick={handlePublishSelected}
                          disabled={publishedSelected}
                          size="sm"
                          style={{
                            backgroundColor: publishedSelected ? "#00A86B" : gold,
                            color: publishedSelected ? "#fff" : "#000",
                          }}
                        >
                          {publishedSelected ? "Published!" : `Publish Selected (${selectedVehicles.size})`}
                        </Button>
                      )}
                      <Button
                        onClick={() => setInventoryView("management")}
                        variant="outline"
                        size="sm"
                        style={{
                          borderColor: jade,
                          color: jade,
                        }}
                      >
                        Back to Management
                      </Button>
                    </div>
                  </div>

                  {/* Search Bar */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <Input
                      type="text"
                      placeholder="Search by make, model, year, price, or VIN..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-neutral-800/50 border-neutral-700 text-white placeholder:text-neutral-500"
                    />
                  </div>

                  {dealerInventory.length === 0 ? (
                    <div className="text-center py-12 bg-neutral-800/50 rounded-lg border border-neutral-700">
                      <Car className="w-12 h-12 mx-auto mb-4 text-neutral-500" />
                      <p className="text-neutral-400 mb-2">No vehicles in inventory</p>
                      <p className="text-sm text-neutral-500">Upload a file to add vehicles</p>
                    </div>
                  ) : filteredInventory.length === 0 ? (
                    <div className="text-center py-12 bg-neutral-800/50 rounded-lg border border-neutral-700">
                      <Search className="w-12 h-12 mx-auto mb-4 text-neutral-500" />
                      <p className="text-neutral-400 mb-2">No vehicles found</p>
                      <p className="text-sm text-neutral-500">Try adjusting your search query</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto">
                      {filteredInventory.map((vehicle) => {
                        const mergedVehicle = getMergedVehicle(vehicle);
                        return (
                        <div
                          key={vehicle.id}
                          className="bg-neutral-800/50 rounded-lg overflow-hidden border border-neutral-700 hover:border-neutral-600 transition-colors relative"
                        >
                          <div className="absolute top-3 left-3 z-10">
                            <div 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleVehicle(vehicle.id);
                              }}
                              className="w-7 h-7 rounded-md cursor-pointer transition-all duration-200 flex items-center justify-center"
                              style={{
                                backgroundColor: selectedVehicles.has(vehicle.id) ? jade : 'rgba(255, 255, 255, 0.9)',
                                border: `2px solid ${selectedVehicles.has(vehicle.id) ? jade : 'rgba(255, 255, 255, 0.9)'}`,
                                boxShadow: selectedVehicles.has(vehicle.id) 
                                  ? `0 0 15px ${jade}, 0 0 25px ${jade}80, 0 0 35px ${jade}40` 
                                  : '0 2px 4px rgba(0, 0, 0, 0.2)',
                              }}
                            >
                              {selectedVehicles.has(vehicle.id) && (
                                <Check className="w-5 h-5 text-white stroke-[3]" />
                              )}
                            </div>
                          </div>
                          <div 
                            onClick={() => setEditingVehicle(mergedVehicle)}
                            className="cursor-pointer"
                          >
                            <img
                              src={mergedVehicle.image}
                              alt={`${mergedVehicle.make} ${mergedVehicle.model}`}
                              className="w-full h-40 object-cover"
                            />
                          </div>
                          <div className="p-4 space-y-2"
                            onClick={() => setEditingVehicle(mergedVehicle)}
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="font-semibold">
                                {mergedVehicle.year} {mergedVehicle.make} {mergedVehicle.model}
                              </h4>
                              <Badge 
                                className="text-xs"
                                style={{
                                  backgroundColor: 
                                    mergedVehicle.status === "sold" ? "#ef4444" :
                                    mergedVehicle.status === "pending" ? "#f59e0b" :
                                    jade,
                                  color: "#fff",
                                }}
                              >
                                {mergedVehicle.status === "sold" ? "Sold" :
                                 mergedVehicle.status === "pending" ? "Pending" :
                                 "Available"}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge 
                                className="text-xs"
                                style={{
                                  backgroundColor: publishedVehicles.has(mergedVehicle.id) ? "#00A86B" : "#666",
                                  color: "#fff",
                                }}
                              >
                                {publishedVehicles.has(mergedVehicle.id) ? "Published Online" : "Not Published"}
                              </Badge>
                            </div>
                            <p className="text-lg font-bold" style={{ color: gold }}>
                              {mergedVehicle.price}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-neutral-400">
                              <span>{mergedVehicle.mileage}</span>
                              {mergedVehicle.vin && <span className="text-xs">VIN: {mergedVehicle.vin.slice(0, 8)}...</span>}
                            </div>
                            {mergedVehicle.description && (
                              <p className="text-xs text-neutral-400 line-clamp-2">
                                {mergedVehicle.description}
                              </p>
                            )}
                            
                            {/* Stats Display */}
                            {(showLikes || showAppointments || showAnalytics) && (
                              <div className="flex items-center gap-3 pt-2 border-t border-neutral-700">
                                {showLikes && (
                                  <div className="flex items-center gap-1 text-xs text-neutral-400">
                                    <Heart className="w-3 h-3" style={{ color: gold }} />
                                    <span>{mergedVehicle.likes || 23}</span>
                                  </div>
                                )}
                                {showAppointments && (
                                  <div className="flex items-center gap-1 text-xs text-neutral-400">
                                    <Calendar className="w-3 h-3" style={{ color: jade }} />
                                    <span>{mergedVehicle.appointments || 5}</span>
                                  </div>
                                )}
                                {showAnalytics && (
                                  <div className="flex items-center gap-1 text-xs text-neutral-400">
                                    <BarChart3 className="w-3 h-3" style={{ color: gold }} />
                                    <span>{mergedVehicle.views || 142}</span>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                      })}
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            <>
              {/* Rating & Stats */}
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5"
                        fill={i < Math.floor(rating) ? gold : "none"}
                        stroke={i < Math.floor(rating) ? gold : "#666"}
                      />
                    ))}
                  </div>
                  <span className="text-lg font-semibold">{rating}</span>
                  <span className="text-neutral-400">({reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-300">
                  <Car className="w-5 h-5" style={{ color: jade }} />
                  <span>{totalListings} Active Listings</span>
                </div>
              </div>

              <Separator className="bg-neutral-800" />

              {/* Contact Info */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Contact Information</h3>
                <div className="space-y-2">
                  {dealer.location && (
                    <div className="flex items-center gap-3 text-neutral-300">
                      <MapPin className="w-4 h-4" style={{ color: jade }} />
                      <span>{dealer.location}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 text-neutral-300">
                    <Phone className="w-4 h-4" style={{ color: jade }} />
                    <a href={`tel:${dealer.phone}`} className="hover:text-white transition-colors">
                      {dealer.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-neutral-300">
                    <Mail className="w-4 h-4" style={{ color: jade }} />
                    <a href={`mailto:${dealer.email}`} className="hover:text-white transition-colors">
                      {dealer.email}
                    </a>
                  </div>
                </div>
              </div>

              <Separator className="bg-neutral-800" />

              {/* Reviews */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Recent Reviews</h3>
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="bg-neutral-800/50 rounded-lg p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{review.author}</span>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-3 h-3"
                                fill={i < review.rating ? gold : "none"}
                                stroke={i < review.rating ? gold : "#666"}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-neutral-400">{review.date}</span>
                      </div>
                      <p className="text-neutral-300 text-sm">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Separator className="bg-neutral-800" />

              {/* Other Listings */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Other Listings from {dealer.name}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {otherListings.map((listing) => (
                    <div
                      key={listing.id}
                      className="bg-neutral-800/50 rounded-lg overflow-hidden hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      <img
                        src={listing.image}
                        alt={`${listing.make} ${listing.model}`}
                        className="w-full h-32 object-cover"
                      />
                      <div className="p-3 space-y-1">
                        <h4 className="font-semibold text-sm">
                          {listing.year} {listing.make} {listing.model}
                        </h4>
                        <p className="text-lg font-bold" style={{ color: gold }}>
                          {listing.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  style={{
                    borderColor: jade,
                    color: jade,
                  }}
                >
                  View All Listings
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>

      {/* Edit Vehicle Dialog */}
      <Dialog open={!!editingVehicle} onOpenChange={() => setEditingVehicle(null)}>
        <DialogContent className="bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-800 text-white border-neutral-700 max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b border-neutral-700/50">
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <Car className="w-6 h-6" style={{ color: jade }} />
              Edit Vehicle Details
            </DialogTitle>
          </DialogHeader>
          
          {editingVehicle && (
            <div className="space-y-6 pt-4">
              {/* Vehicle Image with Status Badge Overlay */}
              <div className="relative group">
                <img
                  src={editingVehicle.image}
                  alt={`${editingVehicle.make} ${editingVehicle.model}`}
                  className="w-full h-72 object-cover rounded-xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-xl" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                    {editingVehicle.year} {editingVehicle.make} {editingVehicle.model}
                  </h3>
                </div>
              </div>

              {/* Status - Toggle */}
              <div className="bg-neutral-800/50 rounded-xl p-5 border border-neutral-700/50">
                <Label className="text-sm font-semibold text-neutral-300 mb-4 block">Vehicle Status</Label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setEditingVehicle({ ...editingVehicle, status: "available" })}
                    className="flex-1 h-14 rounded-lg font-semibold text-base transition-all duration-200 flex items-center justify-center gap-2 border-2"
                    style={{
                      backgroundColor: (editingVehicle.status || "available") === "available" ? jade : "transparent",
                      borderColor: (editingVehicle.status || "available") === "available" ? jade : "#444",
                      color: (editingVehicle.status || "available") === "available" ? "#fff" : "#888",
                      boxShadow: (editingVehicle.status || "available") === "available" 
                        ? `0 0 20px ${jade}40, 0 4px 12px rgba(0,0,0,0.3)` 
                        : "none",
                    }}
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: jade }} />
                    Available
                  </button>
                  
                  <button
                    onClick={() => setEditingVehicle({ ...editingVehicle, status: "pending" })}
                    className="flex-1 h-14 rounded-lg font-semibold text-base transition-all duration-200 flex items-center justify-center gap-2 border-2"
                    style={{
                      backgroundColor: editingVehicle.status === "pending" ? "#f59e0b" : "transparent",
                      borderColor: editingVehicle.status === "pending" ? "#f59e0b" : "#444",
                      color: editingVehicle.status === "pending" ? "#fff" : "#888",
                      boxShadow: editingVehicle.status === "pending" 
                        ? "0 0 20px rgba(245, 158, 11, 0.25), 0 4px 12px rgba(0,0,0,0.3)" 
                        : "none",
                    }}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                    Pending
                  </button>
                  
                  <button
                    onClick={() => setEditingVehicle({ ...editingVehicle, status: "sold" })}
                    className="flex-1 h-14 rounded-lg font-semibold text-base transition-all duration-200 flex items-center justify-center gap-2 border-2"
                    style={{
                      backgroundColor: editingVehicle.status === "sold" ? "#ef4444" : "transparent",
                      borderColor: editingVehicle.status === "sold" ? "#ef4444" : "#444",
                      color: editingVehicle.status === "sold" ? "#fff" : "#888",
                      boxShadow: editingVehicle.status === "sold" 
                        ? "0 0 20px rgba(239, 68, 68, 0.25), 0 4px 12px rgba(0,0,0,0.3)" 
                        : "none",
                    }}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    Sold
                  </button>
                </div>
              </div>

              {/* Vehicle Details Section */}
              <div className="bg-neutral-800/50 rounded-xl p-6 border border-neutral-700/50 space-y-5">
                <h4 className="text-lg font-semibold flex items-center gap-2 mb-4" style={{ color: gold }}>
                  <span className="w-1 h-6 rounded-full" style={{ backgroundColor: gold }} />
                  Vehicle Information
                </h4>
                
                {/* Basic Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-neutral-300">Make</Label>
                    <Input
                      value={editingVehicle.make}
                      onChange={(e) => setEditingVehicle({ ...editingVehicle, make: e.target.value })}
                      className="bg-neutral-800 border-neutral-600 h-11 hover:border-neutral-500 focus:border-jade transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-neutral-300">Model</Label>
                    <Input
                      value={editingVehicle.model}
                      onChange={(e) => setEditingVehicle({ ...editingVehicle, model: e.target.value })}
                      className="bg-neutral-800 border-neutral-600 h-11 hover:border-neutral-500 focus:border-jade transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-neutral-300">Year</Label>
                    <Input
                      type="number"
                      value={editingVehicle.year}
                      onChange={(e) => setEditingVehicle({ ...editingVehicle, year: parseInt(e.target.value) })}
                      className="bg-neutral-800 border-neutral-600 h-11 hover:border-neutral-500 focus:border-jade transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-neutral-300">Price</Label>
                    <Input
                      value={editingVehicle.price}
                      onChange={(e) => setEditingVehicle({ ...editingVehicle, price: e.target.value })}
                      className="bg-neutral-800 border-neutral-600 h-11 hover:border-neutral-500 focus:border-jade transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-neutral-300">Mileage</Label>
                    <Input
                      value={editingVehicle.mileage}
                      onChange={(e) => setEditingVehicle({ ...editingVehicle, mileage: e.target.value })}
                      className="bg-neutral-800 border-neutral-600 h-11 hover:border-neutral-500 focus:border-jade transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-neutral-300">VIN</Label>
                    <Input
                      value={editingVehicle.vin || ""}
                      onChange={(e) => setEditingVehicle({ ...editingVehicle, vin: e.target.value })}
                      className="bg-neutral-800 border-neutral-600 h-11 hover:border-neutral-500 focus:border-jade transition-colors font-mono text-sm"
                      placeholder="17-character VIN"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2 pt-2">
                  <Label className="text-sm font-medium text-neutral-300">Description</Label>
                  <Textarea
                    value={editingVehicle.description || ""}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, description: e.target.value })}
                    className="bg-neutral-800 border-neutral-600 min-h-[120px] hover:border-neutral-500 focus:border-jade transition-colors resize-none"
                    placeholder="Enter detailed vehicle description, features, condition..."
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-2">
                <Button
                  onClick={handleSaveVehicle}
                  className="flex-1 h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all"
                  style={{
                    backgroundColor: jade,
                    color: "#fff",
                  }}
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Save Changes
                </Button>
                <Button
                  onClick={() => setEditingVehicle(null)}
                  variant="outline"
                  className="flex-1 h-12 text-base font-semibold border-2 hover:bg-neutral-800 transition-all"
                  style={{
                    borderColor: "#555",
                    color: "#aaa",
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Dialog>
  );
};

export default DealerProfile;
