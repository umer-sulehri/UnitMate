// src/lib/conversions/temperature.ts
import { UnitDef } from "@/types";

// Temperature requires special handling - not standard toBase/fromBase
// We use celsius as base
export const temperatureUnits: UnitDef[] = [
  {
    id: "c", label: "Celsius", symbol: "°C",
    toBase: (v) => v,
    fromBase: (v) => v,
  },
  {
    id: "f", label: "Fahrenheit", symbol: "°F",
    toBase: (v) => (v - 32) * 5 / 9,
    fromBase: (v) => (v * 9 / 5) + 32,
  },
  {
    id: "k", label: "Kelvin", symbol: "K",
    toBase: (v) => v - 273.15,
    fromBase: (v) => v + 273.15,
  },
  {
    id: "r", label: "Rankine", symbol: "°R",
    toBase: (v) => (v - 491.67) * 5 / 9,
    fromBase: (v) => (v * 9 / 5) + 491.67,
  },
  {
    id: "re", label: "Réaumur", symbol: "°Ré",
    toBase: (v) => v * 5 / 4,
    fromBase: (v) => v * 4 / 5,
  },
];
