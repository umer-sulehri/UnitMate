// src/lib/conversions/index.ts
import { UnitCategory } from "@/types";
import { lengthUnits } from "./length";
import { weightUnits } from "./weight";
import { volumeUnits } from "./volume";
import { temperatureUnits } from "./temperature";
import { speedUnits } from "./speed";
import { timeUnits } from "./time";
import { areaUnits } from "./area";
import { dataUnits } from "./data";
import { energyUnits } from "./energy";
import { pressureUnits } from "./pressure";

export const categories: UnitCategory[] = [
  {
    id: "length",
    label: "Length",
    icon: "ruler",
    color: "from-blue-500 to-cyan-400",
    units: lengthUnits,
  },
  {
    id: "weight",
    label: "Weight",
    icon: "weight",
    color: "from-green-500 to-emerald-400",
    units: weightUnits,
  },
  {
    id: "volume",
    label: "Volume",
    icon: "droplets",
    color: "from-cyan-500 to-teal-400",
    units: volumeUnits,
  },
  {
    id: "temperature",
    label: "Temperature",
    icon: "thermometer",
    color: "from-orange-500 to-amber-400",
    units: temperatureUnits,
  },
  {
    id: "speed",
    label: "Speed",
    icon: "gauge",
    color: "from-purple-500 to-violet-400",
    units: speedUnits,
  },
  {
    id: "time",
    label: "Time",
    icon: "timer",
    color: "from-pink-500 to-rose-400",
    units: timeUnits,
  },
  {
    id: "area",
    label: "Area",
    icon: "grid",
    color: "from-indigo-500 to-blue-400",
    units: areaUnits,
  },
  {
    id: "data",
    label: "Digital",
    icon: "hard-drive",
    color: "from-slate-500 to-gray-400",
    units: dataUnits,
  },
  {
    id: "energy",
    label: "Energy",
    icon: "zap",
    color: "from-yellow-500 to-amber-400",
    units: energyUnits,
  },
  {
    id: "pressure",
    label: "Pressure",
    icon: "activity",
    color: "from-red-500 to-orange-400",
    units: pressureUnits,
  },
  {
    id: "currency",
    label: "Currency",
    icon: "banknote",
    color: "from-emerald-500 to-green-400",
    units: [],
  },
];

export function convertUnit(
  value: number,
  fromUnitId: string,
  toUnitId: string,
  categoryId: string
): number {
  const category = categories.find((c) => c.id === categoryId);
  if (!category) return 0;

  const fromUnit = category.units.find((u) => u.id === fromUnitId);
  const toUnit = category.units.find((u) => u.id === toUnitId);

  if (!fromUnit || !toUnit) return 0;
  if (fromUnitId === toUnitId) return value;

  const baseValue = fromUnit.toBase(value);
  return toUnit.fromBase(baseValue);
}

export { lengthUnits, weightUnits, volumeUnits, temperatureUnits, speedUnits, timeUnits, areaUnits, dataUnits, energyUnits, pressureUnits };
