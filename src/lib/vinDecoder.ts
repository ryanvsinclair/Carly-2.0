// VIN Decoder utility using NHTSA vPIC API
// https://vpic.nhtsa.dot.gov/api/

export interface VINDecodeResult {
  isValid: boolean;
  manufacturer?: string;
  make?: string;
  model?: string;
  modelYear?: number;
  trim?: string;
  series?: string;
  bodyStyle?: string;
  driveType?: string;
  fuelType?: string;
  engineSize?: string;
  engineCylinders?: string;
  transmission?: string;
  doors?: string;
  country?: string;
  plantCode?: string;
  plantCity?: string;
  plantCountry?: string;
  vehicleType?: string;
  gvwr?: string;
  serialNumber?: string;
  possibleTrims?: string[];
  errors?: string[];
  rawData?: Record<string, string>;
}

// Default trims by manufacturer when specific trim can't be decoded
const defaultTrims: Record<string, string[]> = {
  'HYUNDAI': ['SE', 'SEL', 'N Line', 'Limited', 'Calligraphy'],
  'KIA': ['LX', 'LXS', 'S', 'EX', 'GT-Line', 'SX', 'SX Prestige'],
  'TOYOTA': ['L', 'LE', 'SE', 'XLE', 'XSE', 'Limited', 'TRD', 'Platinum'],
  'HONDA': ['LX', 'Sport', 'EX', 'EX-L', 'Touring', 'Type R'],
  'FORD': ['Base', 'XL', 'XLT', 'Lariat', 'King Ranch', 'Platinum', 'Limited'],
  'CHEVROLET': ['LS', 'LT', 'RST', 'LTZ', 'High Country', 'Z71', 'ZR2'],
  'GMC': ['SLE', 'SLT', 'AT4', 'Denali'],
  'NISSAN': ['S', 'SV', 'SL', 'SR', 'Platinum', 'NISMO'],
  'SUBARU': ['Base', 'Premium', 'Sport', 'Limited', 'Touring', 'Wilderness'],
  'MAZDA': ['Base', 'Select', 'Preferred', 'Premium', 'Carbon Edition', 'Turbo'],
  'VOLKSWAGEN': ['S', 'SE', 'SEL', 'SEL Premium', 'R-Line', 'GTI', 'R'],
  'BMW': ['Base', 'Sport Line', 'Luxury Line', 'M Sport', 'M Performance'],
  'MERCEDES-BENZ': ['Base', 'AMG Line', 'AMG', 'Maybach'],
  'AUDI': ['Premium', 'Premium Plus', 'Prestige', 'S Line', 'Black Optics'],
  'LEXUS': ['Base', 'Premium', 'Luxury', 'F Sport', 'Ultra Luxury'],
  'ACURA': ['Base', 'Technology', 'A-Spec', 'Advance', 'Type S'],
  'INFINITI': ['Pure', 'Luxe', 'Essential', 'Sensory', 'Autograph'],
  'JEEP': ['Sport', 'Sport S', 'Latitude', 'Limited', 'Trailhawk', 'Rubicon', 'Sahara'],
  'RAM': ['Tradesman', 'Big Horn', 'Laramie', 'Rebel', 'Limited', 'TRX'],
  'DODGE': ['SXT', 'GT', 'R/T', 'Scat Pack', 'Hellcat'],
  'CHRYSLER': ['Touring', 'Touring L', 'Limited', 'Pinnacle'],
  'TESLA': ['Standard Range', 'Long Range', 'Performance', 'Plaid'],
  'PORSCHE': ['Base', 'S', '4S', 'GTS', 'Turbo', 'Turbo S'],
  'VOLVO': ['Core', 'Plus', 'Ultimate', 'Polestar'],
  'LAND ROVER': ['S', 'SE', 'HSE', 'Autobiography', 'First Edition'],
  'JAGUAR': ['S', 'SE', 'HSE', 'R-Dynamic', 'SVR'],
  'default': ['Base', 'Standard', 'Premium', 'Sport', 'Luxury', 'Limited'],
};

export function validateVIN(vin: string): boolean {
  if (!vin || vin.length !== 17) return false;
  
  // VIN cannot contain I, O, or Q
  if (/[IOQ]/i.test(vin)) return false;
  
  // Must be alphanumeric
  if (!/^[A-HJ-NPR-Z0-9]{17}$/i.test(vin)) return false;
  
  return true;
}

export function formatVIN(vin: string): string {
  if (!vin) return '';
  const clean = vin.toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, '');
  return clean.substring(0, 17);
}

// NHTSA API field mappings
const fieldMappings: Record<string, keyof VINDecodeResult> = {
  'Make': 'make',
  'Manufacturer Name': 'manufacturer',
  'Model': 'model',
  'Model Year': 'modelYear',
  'Trim': 'trim',
  'Series': 'series',
  'Body Class': 'bodyStyle',
  'Drive Type': 'driveType',
  'Fuel Type - Primary': 'fuelType',
  'Displacement (L)': 'engineSize',
  'Engine Number of Cylinders': 'engineCylinders',
  'Transmission Style': 'transmission',
  'Doors': 'doors',
  'Plant Country': 'plantCountry',
  'Plant City': 'plantCity',
  'Plant Company Name': 'plantCode',
  'Vehicle Type': 'vehicleType',
  'GVWR': 'gvwr',
};

// Async function to decode VIN using NHTSA API
export async function decodeVINAsync(vin: string): Promise<VINDecodeResult> {
  // Basic validation
  if (!vin) {
    return { isValid: false, errors: ['VIN is required'] };
  }
  
  const cleanVIN = vin.toUpperCase().trim();
  
  if (cleanVIN.length !== 17) {
    return { isValid: false, errors: ['VIN must be exactly 17 characters'] };
  }
  
  if (/[IOQ]/.test(cleanVIN)) {
    return { isValid: false, errors: ['VIN cannot contain letters I, O, or Q'] };
  }
  
  if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(cleanVIN)) {
    return { isValid: false, errors: ['VIN contains invalid characters'] };
  }

  try {
    // Call NHTSA vPIC API
    const response = await fetch(
      `https://vpic.nhtsa.dot.gov/api/vehicles/decodevin/${cleanVIN}?format=json`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch from NHTSA API');
    }
    
    const data = await response.json();
    
    if (!data.Results || data.Results.length === 0) {
      return { isValid: false, errors: ['No data returned from NHTSA API'] };
    }
    
    // Parse results
    const result: VINDecodeResult = {
      isValid: true,
      rawData: {},
      serialNumber: cleanVIN.substring(11, 17),
    };
    
    const errors: string[] = [];
    
    for (const item of data.Results) {
      const variable = item.Variable;
      const value = item.Value;
      
      // Store raw data
      if (value && value !== 'Not Applicable' && value !== '') {
        result.rawData![variable] = value;
      }
      
      // Check for error codes
      if (variable === 'Error Code' && value && value !== '0') {
        const errorText = item.ValueId;
        if (errorText) {
          errors.push(errorText);
        }
      }
      
      // Map to our result structure
      const mappedField = fieldMappings[variable];
      if (mappedField && value && value !== 'Not Applicable' && value !== '') {
        if (mappedField === 'modelYear') {
          result[mappedField] = parseInt(value, 10);
        } else {
          (result as any)[mappedField] = value;
        }
      }
    }
    
    // Determine country from plant country or first character
    if (result.plantCountry) {
      result.country = result.plantCountry;
    } else {
      const countryMap: Record<string, string> = {
        '1': 'USA', '4': 'USA', '5': 'USA',
        '2': 'Canada',
        '3': 'Mexico',
        'J': 'Japan',
        'K': 'South Korea',
        'L': 'China',
        'S': 'United Kingdom',
        'V': 'France/Spain',
        'W': 'Germany',
        'Y': 'Sweden/Finland',
        'Z': 'Italy',
      };
      result.country = countryMap[cleanVIN.charAt(0)] || 'Unknown';
    }
    
    // If no trim found, provide possible trims
    if (!result.trim && result.make) {
      const makeUpper = result.make.toUpperCase();
      result.possibleTrims = defaultTrims[makeUpper] || defaultTrims['default'];
    }
    
    if (errors.length > 0) {
      result.errors = errors;
    }
    
    return result;
    
  } catch (error) {
    console.error('VIN decode error:', error);
    return { 
      isValid: false, 
      errors: ['Failed to decode VIN. Please check your internet connection and try again.'] 
    };
  }
}

// Synchronous fallback decoder (basic info only)
export function decodeVIN(vin: string): VINDecodeResult {
  // Basic validation
  if (!vin) {
    return { isValid: false, errors: ['VIN is required'] };
  }
  
  const cleanVIN = vin.toUpperCase().trim();
  
  if (cleanVIN.length !== 17) {
    return { isValid: false, errors: ['VIN must be exactly 17 characters'] };
  }
  
  if (/[IOQ]/.test(cleanVIN)) {
    return { isValid: false, errors: ['VIN cannot contain letters I, O, or Q'] };
  }
  
  if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(cleanVIN)) {
    return { isValid: false, errors: ['VIN contains invalid characters'] };
  }
  
  // Return basic validation success - actual decoding should use async version
  return {
    isValid: true,
    serialNumber: cleanVIN.substring(11, 17),
  };
}

export function getPossibleTrims(make: string): string[] {
  const makeUpper = make?.toUpperCase() || '';
  return defaultTrims[makeUpper] || defaultTrims['default'];
}
