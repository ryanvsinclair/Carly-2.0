// AI-powered search query parser
export interface ParsedFilters {
  makes?: string[];
  models?: string[];
  priceMax?: number;
  priceMin?: number;
  yearMin?: number;
  yearMax?: number;
  mileageMax?: number;
  bodyTypes?: string[];
  fuelTypes?: string[];
  colors?: string[];
  conditions?: string[];
}

export function parseSearchQuery(query: string): ParsedFilters {
  const lowerQuery = query.toLowerCase();
  const filters: ParsedFilters = {};

  // Extract car makes (common brands)
  const makes = [
    'tesla', 'toyota', 'honda', 'ford', 'chevrolet', 'chevy', 'bmw', 'mercedes', 
    'audi', 'lexus', 'nissan', 'mazda', 'subaru', 'volkswagen', 'vw', 'hyundai',
    'kia', 'jeep', 'ram', 'dodge', 'gmc', 'cadillac', 'porsche', 'volvo', 'acura',
    'infiniti', 'lincoln', 'buick', 'chrysler', 'mitsubishi', 'genesis', 'alfa romeo',
    'land rover', 'jaguar', 'mini', 'fiat', 'maserati', 'bentley', 'rolls-royce',
    'lamborghini', 'ferrari', 'mclaren', 'aston martin', 'bugatti'
  ];
  
  const foundMakes: string[] = [];
  makes.forEach(make => {
    if (lowerQuery.includes(make)) {
      // Capitalize properly
      const capitalizedMake = make.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' ');
      foundMakes.push(capitalizedMake);
    }
  });
  if (foundMakes.length > 0) filters.makes = foundMakes;

  // Extract models (common models)
  const models: { [key: string]: string[] } = {
    'tesla': ['model 3', 'model s', 'model x', 'model y'],
    'toyota': ['camry', 'corolla', 'rav4', 'highlander', 'tacoma', 'tundra', 'prius', '4runner'],
    'honda': ['civic', 'accord', 'cr-v', 'pilot', 'odyssey', 'ridgeline'],
    'ford': ['f-150', 'f150', 'mustang', 'explorer', 'escape', 'bronco', 'ranger', 'edge'],
    'chevrolet': ['silverado', 'tahoe', 'suburban', 'equinox', 'traverse', 'malibu', 'camaro', 'corvette'],
    'bmw': ['3 series', '5 series', '7 series', 'x3', 'x5', 'x7', 'm3', 'm5'],
    'mercedes': ['c-class', 'e-class', 's-class', 'gle', 'glc', 'gls', 'amg'],
    'audi': ['a3', 'a4', 'a6', 'a8', 'q3', 'q5', 'q7', 'q8', 'e-tron'],
  };

  const foundModels: string[] = [];
  Object.entries(models).forEach(([make, modelList]) => {
    modelList.forEach(model => {
      if (lowerQuery.includes(model)) {
        const capitalizedModel = model.split(' ').map(word => 
          word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
        foundModels.push(capitalizedModel);
      }
    });
  });
  if (foundModels.length > 0) filters.models = foundModels;

  // Extract price constraints
  const pricePatterns = [
    /under\s+\$?(\d+(?:,\d{3})*(?:k)?)/i,
    /below\s+\$?(\d+(?:,\d{3})*(?:k)?)/i,
    /less than\s+\$?(\d+(?:,\d{3})*(?:k)?)/i,
    /max\s+\$?(\d+(?:,\d{3})*(?:k)?)/i,
    /maximum\s+\$?(\d+(?:,\d{3})*(?:k)?)/i,
    /\$?(\d+(?:,\d{3})*(?:k)?)\s+or less/i,
  ];

  pricePatterns.forEach(pattern => {
    const match = query.match(pattern);
    if (match) {
      let price = match[1].replace(/,/g, '');
      if (price.endsWith('k')) {
        price = price.slice(0, -1);
        filters.priceMax = parseInt(price) * 1000;
      } else {
        filters.priceMax = parseInt(price);
      }
    }
  });

  const minPricePatterns = [
    /over\s+\$?(\d+(?:,\d{3})*(?:k)?)/i,
    /above\s+\$?(\d+(?:,\d{3})*(?:k)?)/i,
    /more than\s+\$?(\d+(?:,\d{3})*(?:k)?)/i,
    /min\s+\$?(\d+(?:,\d{3})*(?:k)?)/i,
    /minimum\s+\$?(\d+(?:,\d{3})*(?:k)?)/i,
  ];

  minPricePatterns.forEach(pattern => {
    const match = query.match(pattern);
    if (match) {
      let price = match[1].replace(/,/g, '');
      if (price.endsWith('k')) {
        price = price.slice(0, -1);
        filters.priceMin = parseInt(price) * 1000;
      } else {
        filters.priceMin = parseInt(price);
      }
    }
  });

  // Extract year constraints
  const yearPatterns = [
    /(\d{4})\s+or newer/i,
    /(\d{4})\+/i,
    /after\s+(\d{4})/i,
    /newer than\s+(\d{4})/i,
  ];

  yearPatterns.forEach(pattern => {
    const match = query.match(pattern);
    if (match) {
      filters.yearMin = parseInt(match[1]);
    }
  });

  const maxYearPatterns = [
    /(\d{4})\s+or older/i,
    /before\s+(\d{4})/i,
    /older than\s+(\d{4})/i,
  ];

  maxYearPatterns.forEach(pattern => {
    const match = query.match(pattern);
    if (match) {
      filters.yearMax = parseInt(match[1]);
    }
  });

  // Specific year
  const specificYearMatch = query.match(/\b(20\d{2})\b/);
  if (specificYearMatch && !filters.yearMin && !filters.yearMax) {
    const year = parseInt(specificYearMatch[1]);
    filters.yearMin = year;
    filters.yearMax = year;
  }

  // Extract mileage constraints
  const mileagePatterns = [
    /under\s+(\d+(?:,\d{3})*)\s*(?:miles|mi)/i,
    /below\s+(\d+(?:,\d{3})*)\s*(?:miles|mi)/i,
    /less than\s+(\d+(?:,\d{3})*)\s*(?:miles|mi)/i,
    /max\s+(\d+(?:,\d{3})*)\s*(?:miles|mi)/i,
  ];

  mileagePatterns.forEach(pattern => {
    const match = query.match(pattern);
    if (match) {
      filters.mileageMax = parseInt(match[1].replace(/,/g, ''));
    }
  });

  // Extract body types
  const bodyTypes = ['sedan', 'suv', 'truck', 'coupe', 'convertible', 'wagon', 'van', 'hatchback', 'crossover'];
  const foundBodyTypes: string[] = [];
  bodyTypes.forEach(type => {
    if (lowerQuery.includes(type)) {
      foundBodyTypes.push(type.charAt(0).toUpperCase() + type.slice(1));
    }
  });
  if (foundBodyTypes.length > 0) filters.bodyTypes = foundBodyTypes;

  // Extract fuel types
  const fuelTypes = ['electric', 'hybrid', 'gas', 'gasoline', 'diesel', 'plug-in'];
  const foundFuelTypes: string[] = [];
  fuelTypes.forEach(type => {
    if (lowerQuery.includes(type)) {
      if (type === 'gasoline') {
        foundFuelTypes.push('Gas');
      } else if (type === 'plug-in') {
        foundFuelTypes.push('Plug-in Hybrid');
      } else {
        foundFuelTypes.push(type.charAt(0).toUpperCase() + type.slice(1));
      }
    }
  });
  if (foundFuelTypes.length > 0) filters.fuelTypes = foundFuelTypes;

  // Extract colors
  const colors = ['black', 'white', 'silver', 'gray', 'grey', 'red', 'blue', 'green', 'yellow', 'orange', 'brown', 'gold', 'beige'];
  const foundColors: string[] = [];
  colors.forEach(color => {
    if (lowerQuery.includes(color)) {
      foundColors.push(color.charAt(0).toUpperCase() + color.slice(1));
    }
  });
  if (foundColors.length > 0) filters.colors = foundColors;

  // Extract condition
  if (lowerQuery.includes('new') && !lowerQuery.includes('newer')) {
    filters.conditions = ['New'];
  } else if (lowerQuery.includes('used') || lowerQuery.includes('pre-owned')) {
    filters.conditions = ['Used'];
  } else if (lowerQuery.includes('certified')) {
    filters.conditions = ['Certified Pre-Owned'];
  }

  return filters;
}
