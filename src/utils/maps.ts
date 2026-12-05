export function buildGoogleMapsEmbedUrl(address: string, zoom = 16): string {
  const cleanAddress = address.trim();
  const safeZoom = Math.min(20, Math.max(10, Math.round(zoom)));
  const params = new URLSearchParams({
    q: cleanAddress,
    hl: 'vi',
    z: String(safeZoom),
    ie: 'UTF8',
    output: 'embed',
  });
  return `https://maps.google.com/maps?${params.toString()}`;
}
