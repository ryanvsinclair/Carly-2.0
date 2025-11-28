import React from "react";
import { FileText, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface CarfaxButtonProps {
  vin: string;
  carfaxUrl?: string;
  compact?: boolean;
  className?: string;
  variant?: 'white' | 'yellow';
}

const CarfaxButton = ({ 
  vin, 
  carfaxUrl, 
  compact = false,
  className = "",
  variant = 'white'
}: CarfaxButtonProps) => {
  const handleCarfaxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (carfaxUrl) {
      // Open provided Carfax report
      window.open(carfaxUrl, '_blank', 'noopener,noreferrer');
    } else {
      // Open Carfax website with VIN pre-filled
      window.open(
        `https://www.carfax.com/vehicle/${vin}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  const bgColor = variant === 'yellow' ? '#FFD700' : '#ffffff';
  const borderColor = variant === 'yellow' ? '#FFD700' : '#ffffff';

  if (compact) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCarfaxClick}
              className={`h-8 px-2 border-2 ${className}`}
              style={{
                backgroundColor: bgColor,
                borderColor: borderColor,
                color: '#000'
              }}
            >
              <FileText className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs font-semibold">
              {carfaxUrl ? "View Carfax Report" : "Get Carfax Report"}
            </p>
            <p className="text-xs text-neutral-400">VIN: {vin}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return (
    <Button
      variant="outline"
      onClick={handleCarfaxClick}
      className={`w-full border-2 ${className}`}
      style={{
        backgroundColor: bgColor,
        borderColor: borderColor,
        color: '#000'
      }}
    >
      <FileText className="w-4 h-4 mr-2" />
      {carfaxUrl ? "View Carfax Report" : "Get Carfax Report"}
      <ExternalLink className="w-3 h-3 ml-2 opacity-50" />
    </Button>
  );
};

export default CarfaxButton;
