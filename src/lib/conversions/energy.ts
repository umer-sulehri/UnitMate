// src/lib/conversions/energy.ts
import { UnitDef } from "@/types";

export const energyUnits: UnitDef[] = [
  { id: "j", label: "Joule", symbol: "J", toBase: (v) => v, fromBase: (v) => v },
  { id: "kj", label: "Kilojoule", symbol: "kJ", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { id: "cal", label: "Calorie", symbol: "cal", toBase: (v) => v * 4.184, fromBase: (v) => v / 4.184 },
  { id: "kcal", label: "Kilocalorie", symbol: "kcal", toBase: (v) => v * 4184, fromBase: (v) => v / 4184 },
  { id: "wh", label: "Watt-hour", symbol: "Wh", toBase: (v) => v * 3600, fromBase: (v) => v / 3600 },
  { id: "kwh", label: "Kilowatt-hour", symbol: "kWh", toBase: (v) => v * 3600000, fromBase: (v) => v / 3600000 },
  { id: "btu", label: "BTU", symbol: "BTU", toBase: (v) => v * 1055.06, fromBase: (v) => v / 1055.06 },
  { id: "ev", label: "Electronvolt", symbol: "eV", toBase: (v) => v * 1.60218e-19, fromBase: (v) => v / 1.60218e-19 },
  { id: "therm", label: "US Therm", symbol: "therm", toBase: (v) => v * 1.05506e8, fromBase: (v) => v / 1.05506e8 },
];
