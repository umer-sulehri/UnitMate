// src/lib/conversions/speed.ts
import { UnitDef } from "@/types";

export const speedUnits: UnitDef[] = [
  { id: "mps", label: "Meters/second", symbol: "m/s", toBase: (v) => v, fromBase: (v) => v },
  { id: "kmph", label: "Kilometers/hour", symbol: "km/h", toBase: (v) => v / 3.6, fromBase: (v) => v * 3.6 },
  { id: "mph", label: "Miles/hour", symbol: "mph", toBase: (v) => v * 0.44704, fromBase: (v) => v / 0.44704 },
  { id: "kn", label: "Knot", symbol: "kn", toBase: (v) => v * 0.514444, fromBase: (v) => v / 0.514444 },
  { id: "fps", label: "Feet/second", symbol: "ft/s", toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
  { id: "mach", label: "Mach Number", symbol: "Ma", toBase: (v) => v * 343, fromBase: (v) => v / 343 },
  { id: "c", label: "Speed of Light", symbol: "c", toBase: (v) => v * 299792458, fromBase: (v) => v / 299792458 },
];
