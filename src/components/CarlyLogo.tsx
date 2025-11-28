import React from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface CarlyLogoProps {
  size?: number;
  className?: string;
  showDownload?: boolean;
}

export default function CarlyLogo({ size = 24, className = "", showDownload = false }: CarlyLogoProps) {
  const downloadSVG = () => {
    const svgContent = `<svg width="512" height="512" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="carlyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFD700" />
      <stop offset="100%" stop-color="#00A86B" />
    </linearGradient>
  </defs>
  <path d="M 70 15 A 35 35 0 1 0 70 85" stroke="url(#carlyGradient)" stroke-width="12" stroke-linecap="round" fill="none" />
  <circle cx="50" cy="50" r="15" fill="url(#carlyGradient)" opacity="0.3" />
</svg>`;
    
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'carly-logo.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadPNG = async (size: number) => {
    const svgContent = `<svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="carlyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFD700" />
      <stop offset="100%" stop-color="#00A86B" />
    </linearGradient>
  </defs>
  <path d="M 70 15 A 35 35 0 1 0 70 85" stroke="url(#carlyGradient)" stroke-width="12" stroke-linecap="round" fill="none" />
  <circle cx="50" cy="50" r="15" fill="url(#carlyGradient)" opacity="0.3" />
</svg>`;
    
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    
    const img = new Image();
    const svgBlob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    
    img.onload = () => {
      ctx?.drawImage(img, 0, 0);
      canvas.toBlob((blob) => {
        if (blob) {
          const pngUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = pngUrl;
          link.download = `carly-logo-${size}px.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(pngUrl);
        }
      });
      URL.revokeObjectURL(url);
    };
    
    img.src = url;
  };

  return (
    <div className="flex items-center gap-2">
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <defs>
          <linearGradient id="carlyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#00A86B" />
          </linearGradient>
        </defs>
        
        {/* Outer C */}
        <path
          d="M 70 15 A 35 35 0 1 0 70 85"
          stroke="url(#carlyGradient)"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Inner accent */}
        <circle
          cx="50"
          cy="50"
          r="15"
          fill="url(#carlyGradient)"
          opacity="0.3"
        />
      </svg>
      
      {showDownload && (
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={downloadSVG}
            className="h-7 px-2 text-xs"
          >
            <Download className="w-3 h-3 mr-1" />
            SVG
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => downloadPNG(512)}
            className="h-7 px-2 text-xs"
          >
            <Download className="w-3 h-3 mr-1" />
            PNG
          </Button>
        </div>
      )}
    </div>
  );
}
