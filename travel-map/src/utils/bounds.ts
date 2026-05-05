import type { BBox } from '../types';

export function computeBBox(coords: [number, number][]): BBox | null {
  if (coords.length === 0) return null;

  let minLng = Infinity, maxLng = -Infinity;
  let minLat = Infinity, maxLat = -Infinity;

  for (const [lng, lat] of coords) {
    if (lng < minLng) minLng = lng;
    if (lng > maxLng) maxLng = lng;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
  }

  const lngPad = Math.max((maxLng - minLng) * 0.25, 1.5);
  const latPad = Math.max((maxLat - minLat) * 0.25, 1.5);

  return {
    minLng: minLng - lngPad,
    maxLng: maxLng + lngPad,
    minLat: minLat - latPad,
    maxLat: maxLat + latPad,
  };
}

const REF_LNG = 50;    // degrees visible at zoom=1
const REF_LAT = 35;
const REF_SIZE = 800;  // reference chart dimension in px

export function bboxToGeoConfig(
  bbox: BBox,
  chartWidth: number,
  chartHeight: number,
): { center: [number, number]; zoom: number } {
  const center: [number, number] = [
    (bbox.minLng + bbox.maxLng) / 2,
    (bbox.minLat + bbox.maxLat) / 2,
  ];

  const lngSpan = bbox.maxLng - bbox.minLng;
  const latSpan = bbox.maxLat - bbox.minLat;

  const zoomByWidth = (REF_LNG / lngSpan) * (REF_SIZE / Math.max(chartWidth, 1));
  const zoomByHeight = (REF_LAT / latSpan) * (REF_SIZE / Math.max(chartHeight, 1));

  let zoom = Math.min(zoomByWidth, zoomByHeight);
  zoom = Math.max(1, Math.min(zoom, 20));

  return { center, zoom };
}
