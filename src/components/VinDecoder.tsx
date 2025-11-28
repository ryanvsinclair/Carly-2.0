import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { decodeVINAsync, validateVIN, formatVIN, VINDecodeResult } from "@/lib/vinDecoder";
import { Search, CheckCircle2, XCircle, Car, Calendar, MapPin, Hash, Settings2, Fuel, Gauge, Cog, DoorOpen, Truck } from "lucide-react";
import { jade, gold } from "@/data/mockData";

interface VinDecoderProps {
  isDarkMode?: boolean;
  onVinDecoded?: (vinData: VINDecodeResult, vin: string) => void;
  onAddCar?: (vinData: VINDecodeResult, vin: string) => void;
}

export default function VinDecoder({ isDarkMode = false, onVinDecoded, onAddCar }: VinDecoderProps) {
  const [vin, setVin] = useState("");
  const [decodedData, setDecodedData] = useState<VINDecodeResult | null>(null);
  const [isDecoding, setIsDecoding] = useState(false);
  const [showTrimSelector, setShowTrimSelector] = useState(false);
  const [selectedTrim, setSelectedTrim] = useState<string | null>(null);

  const handleDecode = async () => {
    setIsDecoding(true);
    setSelectedTrim(null);
    
    try {
      const result = await decodeVINAsync(vin);
      setDecodedData(result);
      
      if (result.isValid && onVinDecoded) {
        onVinDecoded(result, vin);
      }
      
      // Auto-show trim selector if trim couldn't be decoded
      if (result.isValid && !result.trim && result.possibleTrims?.length) {
        setShowTrimSelector(true);
      }
    } catch (error) {
      setDecodedData({ isValid: false, errors: ['Failed to decode VIN'] });
    } finally {
      setIsDecoding(false);
    }
  };

  const handleTrimSelect = (trim: string) => {
    setSelectedTrim(trim);
    setDecodedData({ ...decodedData, trim, possibleTrims: undefined });
    setShowTrimSelector(false);
  };

  const handleAddCar = () => {
    if (decodedData?.isValid && onAddCar) {
      const finalData = selectedTrim ? { ...decodedData, trim: selectedTrim } : decodedData;
      onAddCar(finalData, vin);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatVIN(e.target.value);
    setVin(formatted);
    if (formatted.length === 17) {
      setDecodedData(null);
      setSelectedTrim(null);
    }
  };

  const isValid = validateVIN(vin);

  return (
    <div className="w-full max-w-2xl mx-auto p-4 space-y-4" style={{ backgroundColor: isDarkMode ? '#0a0a0a' : '#ffffff' }}>
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Car className="w-8 h-8" style={{ color: jade }} />
          <h2 className="text-3xl font-bold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
            VIN Decoder
          </h2>
        </div>
        <p className="text-sm" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
          Enter a 17-character Vehicle Identification Number
        </p>
      </div>

      <Card className="p-6" style={{ 
        backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
        border: `1px solid ${isDarkMode ? '#404040' : '#e0e0e0'}`
      }}>
        <div className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1 space-y-1">
              <Input
                placeholder="Enter VIN (e.g., 5YJ3E1EA1KF123456)"
                value={vin}
                onChange={handleInputChange}
                maxLength={17}
                className="text-lg font-mono uppercase h-12 pr-4"
                style={{
                  backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                  color: isDarkMode ? '#ffffff' : '#1a1a1a',
                  borderColor: vin.length === 17 ? (isValid ? jade : '#ef4444') : isDarkMode ? '#404040' : '#e0e0e0'
                }}
              />
              <div className="flex items-center justify-between px-1">
                <span className="text-xs" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
                  {vin.length}/17 characters
                </span>
                {vin.length === 17 && (
                  <div className="flex items-center gap-1">
                    {isValid ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" style={{ color: jade }} />
                        <span className="text-xs" style={{ color: jade }}>Valid VIN</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-red-500" />
                        <span className="text-xs text-red-500">Invalid VIN</span>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
            <Button
              onClick={handleDecode}
              disabled={!isValid || isDecoding}
              className="px-6"
              style={{
                backgroundColor: isValid ? jade : isDarkMode ? '#404040' : '#e0e0e0',
                color: isValid ? '#ffffff' : isDarkMode ? '#737373' : '#a3a3a3'
              }}
            >
              {isDecoding ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Decoding...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Decode
                </span>
              )}
            </Button>
          </div>

          {decodedData && !decodedData.isValid && (
            <Alert variant="destructive">
              <XCircle className="h-4 w-4" />
              <AlertDescription>
                {decodedData.errors?.join(', ') || 'Invalid VIN'}
              </AlertDescription>
            </Alert>
          )}
        </div>
      </Card>

      {decodedData && decodedData.isValid && (
        <Card className="p-6 space-y-4" style={{ 
          backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
          border: `1px solid ${isDarkMode ? '#404040' : '#e0e0e0'}`
        }}>
          <div className="flex items-center gap-2 pb-4 border-b" style={{ borderColor: isDarkMode ? '#404040' : '#e0e0e0' }}>
            <CheckCircle2 className="w-6 h-6" style={{ color: jade }} />
            <h3 className="text-xl font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
              VIN Decoded Successfully
            </h3>
          </div>

          {/* Primary Info - Make, Model, Year */}
          <div className="p-4 rounded-lg" style={{ backgroundColor: isDarkMode ? '#262626' : '#f5f5f5' }}>
            <div className="text-center">
              <p className="text-2xl font-bold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                {decodedData.modelYear} {decodedData.make} {decodedData.model}
              </p>
              {(decodedData.trim || selectedTrim || decodedData.series) && (
                <p className="text-lg" style={{ color: gold }}>
                  {decodedData.series && `${decodedData.series} `}{decodedData.trim || selectedTrim}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {/* Make */}
            {decodedData.make && (
              <div className="space-y-1">
                <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Make</span>
                <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  {decodedData.make}
                </p>
              </div>
            )}

            {/* Model */}
            {decodedData.model && (
              <div className="space-y-1">
                <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Model</span>
                <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  {decodedData.model}
                </p>
              </div>
            )}

            {/* Year */}
            {decodedData.modelYear && (
              <div className="space-y-1">
                <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Year</span>
                <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  {decodedData.modelYear}
                </p>
              </div>
            )}

            {/* Series/Trim */}
            <div className="space-y-1">
              <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Series/Trim</span>
              {decodedData.trim || selectedTrim ? (
                <div className="flex items-center gap-1">
                  <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                    {decodedData.series && `${decodedData.series} `}{decodedData.trim || selectedTrim}
                  </p>
                  {selectedTrim && (
                    <Badge className="text-xs" style={{ backgroundColor: gold, color: '#1a1a1a' }}>Manual</Badge>
                  )}
                </div>
              ) : (
                <Button
                  onClick={() => setShowTrimSelector(true)}
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs"
                  style={{ borderColor: gold, color: gold }}
                >
                  Select Trim
                </Button>
              )}
            </div>

            {/* Body Style */}
            {decodedData.bodyStyle && (
              <div className="space-y-1">
                <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Body Style</span>
                <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  {decodedData.bodyStyle}
                </p>
              </div>
            )}

            {/* Drive Type */}
            {decodedData.driveType && (
              <div className="space-y-1">
                <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Drive Type</span>
                <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  {decodedData.driveType}
                </p>
              </div>
            )}

            {/* Fuel Type */}
            {decodedData.fuelType && (
              <div className="space-y-1">
                <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Fuel Type</span>
                <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  {decodedData.fuelType}
                </p>
              </div>
            )}

            {/* Engine */}
            {(decodedData.engineSize || decodedData.engineCylinders) && (
              <div className="space-y-1">
                <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Engine</span>
                <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  {decodedData.engineSize && `${decodedData.engineSize}L `}
                  {decodedData.engineCylinders && `${decodedData.engineCylinders}-cyl`}
                </p>
              </div>
            )}

            {/* Transmission */}
            {decodedData.transmission && (
              <div className="space-y-1">
                <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Transmission</span>
                <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  {decodedData.transmission}
                </p>
              </div>
            )}

            {/* Doors */}
            {decodedData.doors && (
              <div className="space-y-1">
                <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Doors</span>
                <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  {decodedData.doors}
                </p>
              </div>
            )}

            {/* Country */}
            {decodedData.country && (
              <div className="space-y-1">
                <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Country</span>
                <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  {decodedData.country}
                </p>
              </div>
            )}

            {/* Plant */}
            {decodedData.plantCity && (
              <div className="space-y-1">
                <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Plant Location</span>
                <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  {decodedData.plantCity}
                </p>
              </div>
            )}

            {/* Manufacturer */}
            {decodedData.manufacturer && (
              <div className="space-y-1">
                <span className="text-xs font-medium" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>Manufacturer</span>
                <p className="text-sm font-semibold" style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
                  {decodedData.manufacturer}
                </p>
              </div>
            )}
          </div>

          {/* VIN Breakdown */}
          <div className="pt-4 border-t space-y-3" style={{ borderColor: isDarkMode ? '#404040' : '#e0e0e0' }}>
            <h4 className="text-sm font-semibold" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
              VIN Breakdown
            </h4>
            <div className="flex flex-wrap gap-2 font-mono text-sm">
              <Badge variant="outline" className="px-3 py-1" style={{ 
                backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                borderColor: jade,
                color: isDarkMode ? '#ffffff' : '#1a1a1a'
              }}>
                <span style={{ color: jade }}>WMI:</span> {vin.substring(0, 3)}
              </Badge>
              <Badge variant="outline" className="px-3 py-1" style={{ 
                backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                borderColor: gold,
                color: isDarkMode ? '#ffffff' : '#1a1a1a'
              }}>
                <span style={{ color: gold }}>VDS:</span> {vin.substring(3, 9)}
              </Badge>
              <Badge variant="outline" className="px-3 py-1" style={{ 
                backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                borderColor: isDarkMode ? '#a3a3a3' : '#737373',
                color: isDarkMode ? '#ffffff' : '#1a1a1a'
              }}>
                <span style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>VIS:</span> {vin.substring(9, 17)}
              </Badge>
            </div>
          </div>

          {/* Add Car Button */}
          {onAddCar && (
            <div className="pt-4">
              <Button
                onClick={handleAddCar}
                className="w-full py-3"
                style={{
                  background: `linear-gradient(135deg, ${jade} 0%, #008c5a 100%)`,
                  color: '#ffffff'
                }}
              >
                Add to My Inventory
              </Button>
            </div>
          )}
        </Card>
      )}

      {/* Trim Selector Dialog */}
      <Dialog open={showTrimSelector} onOpenChange={setShowTrimSelector}>
        <DialogContent style={{
          backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
          border: `1px solid ${isDarkMode ? '#404040' : '#e0e0e0'}`
        }}>
          <DialogHeader>
            <DialogTitle style={{ color: isDarkMode ? '#ffffff' : '#1a1a1a' }}>
              <div className="flex items-center gap-2">
                <Settings2 className="w-5 h-5" style={{ color: gold }} />
                Select Trim Level
              </div>
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm mb-4" style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}>
              We couldn't automatically detect the trim level from the VIN. Please select the correct trim:
            </p>
            <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto">
              {decodedData?.possibleTrims?.map((trim: string) => (
                <Button
                  key={trim}
                  variant="outline"
                  onClick={() => handleTrimSelect(trim)}
                  className="justify-start h-auto py-3 px-4"
                  style={{
                    backgroundColor: isDarkMode ? '#262626' : '#f5f5f5',
                    borderColor: isDarkMode ? '#404040' : '#e0e0e0',
                    color: isDarkMode ? '#ffffff' : '#1a1a1a'
                  }}
                >
                  {trim}
                </Button>
              ))}
            </div>
            <Button
              variant="ghost"
              onClick={() => setShowTrimSelector(false)}
              className="w-full mt-4"
              style={{ color: isDarkMode ? '#a3a3a3' : '#737373' }}
            >
              Skip for now
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
