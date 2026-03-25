// src/lib/conversions/pressure.ts
import { UnitDef } from "@/types";

export const pressureUnits: UnitDef[] = [
  { id: "pa", label: "Pascal", symbol: "Pa", toBase: (v) => v, fromBase: (v) => v },
  { id: "kpa", label: "Kilopascal", symbol: "kPa", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { id: "mpa", label: "Megapascal", symbol: "MPa", toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
  { id: "bar", label: "Bar", symbol: "bar", toBase: (v) => v * 100000, fromBase: (v) => v / 100000 },
  { id: "mbar", label: "Millibar", symbol: "mbar", toBase: (v) => v * 100, fromBase: (v) => v / 100 },
  { id: "atm", label: "Atmosphere", symbol: "atm", toBase: (v) => v * 101325, fromBase: (v) => v / 101325 },
  { id: "psi", label: "PSI", symbol: "psi", toBase: (v) => v * 6894.76, fromBase: (v) => v / 6894.76 },
  { id: "mmhg", label: "Millimeter of Mercury", symbol: "mmHg", toBase: (v) => v * 133.322, fromBase: (v) => v / 133.322 },
  { id: "torr", label: "Torr", symbol: "Torr", toBase: (v) => v * 133.322, fromBase: (v) => v / 133.322 },
  { id: "inhg", label: "Inch of Mercury", symbol: "inHg", toBase: (v) => v * 3386.39, fromBase: (v) => v / 3386.39 },
];
