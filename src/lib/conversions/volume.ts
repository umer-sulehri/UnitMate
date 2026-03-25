// src/lib/conversions/volume.ts
import { UnitDef } from "@/types";

export const volumeUnits: UnitDef[] = [
  { id: "ml", label: "Milliliter", symbol: "mL", toBase: (v) => v, fromBase: (v) => v },
  { id: "l", label: "Liter", symbol: "L", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { id: "m3", label: "Cubic Meter", symbol: "m³", toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
  { id: "cm3", label: "Cubic Centimeter", symbol: "cm³", toBase: (v) => v, fromBase: (v) => v },
  { id: "tsp", label: "Teaspoon", symbol: "tsp", toBase: (v) => v * 4.92892, fromBase: (v) => v / 4.92892 },
  { id: "tbsp", label: "Tablespoon", symbol: "tbsp", toBase: (v) => v * 14.7868, fromBase: (v) => v / 14.7868 },
  { id: "floz", label: "Fluid Ounce", symbol: "fl oz", toBase: (v) => v * 29.5735, fromBase: (v) => v / 29.5735 },
  { id: "cup", label: "Cup", symbol: "cup", toBase: (v) => v * 236.588, fromBase: (v) => v / 236.588 },
  { id: "pt", label: "Pint", symbol: "pt", toBase: (v) => v * 473.176, fromBase: (v) => v / 473.176 },
  { id: "qt", label: "Quart", symbol: "qt", toBase: (v) => v * 946.353, fromBase: (v) => v / 946.353 },
  { id: "gal", label: "Gallon (US)", symbol: "gal", toBase: (v) => v * 3785.41, fromBase: (v) => v / 3785.41 },
  { id: "ukgal", label: "Gallon (UK)", symbol: "uk gal", toBase: (v) => v * 4546.09, fromBase: (v) => v / 4546.09 },
];
