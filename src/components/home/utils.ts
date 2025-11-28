export const formatDistance = (kmStr: string): string => {
  const km = parseFloat(kmStr.replace(/[^0-9.]/g, ''));
  return `${km.toLocaleString()} km`;
};
