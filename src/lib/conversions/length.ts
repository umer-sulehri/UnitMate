// src/lib/conversions/length.ts
import { UnitDef } from "@/types";

export const lengthUnits: UnitDef[] = [
  { id: "mm", label: "Millimeter", symbol: "mm", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { id: "cm", label: "Centimeter", symbol: "cm", toBase: (v) => v / 100, fromBase: (v) => v * 100 },
  { id: "m", label: "Meter", symbol: "m", toBase: (v) => v, fromBase: (v) => v },
  { id: "km", label: "Kilometer", symbol: "km", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { id: "in", label: "Inch", symbol: "in", toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
  { id: "ft", label: "Foot", symbol: "ft", toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
  { id: "yd", label: "Yard", symbol: "yd", toBase: (v) => v * 0.9144, fromBase: (v) => v / 0.9144 },
  { id: "mi", label: "Mile", symbol: "mi", toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
  { id: "nmi", label: "Nautical Mile", symbol: "nmi", toBase: (v) => v * 1852, fromBase: (v) => v / 1852 },
  { id: "μm", label: "Micrometer", symbol: "μm", toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  { id: "nm", label: "Nanometer", symbol: "nm", toBase: (v) => v / 1e9, fromBase: (v) => v * 1e9 },
  { id: "ly", label: "Light Year", symbol: "ly", toBase: (v) => v * 9.461e15, fromBase: (v) => v / 9.461e15 },
];
