// src/lib/conversions/data.ts
import { UnitDef } from "@/types";

export const dataUnits: UnitDef[] = [
  { id: "bit", label: "Bit", symbol: "bit", toBase: (v) => v / 8, fromBase: (v) => v * 8 },
  { id: "b", label: "Byte", symbol: "B", toBase: (v) => v, fromBase: (v) => v },
  { id: "kb", label: "Kilobyte", symbol: "KB", toBase: (v) => v * 1024, fromBase: (v) => v / 1024 },
  { id: "mb", label: "Megabyte", symbol: "MB", toBase: (v) => v * 1048576, fromBase: (v) => v / 1048576 },
  { id: "gb", label: "Gigabyte", symbol: "GB", toBase: (v) => v * 1073741824, fromBase: (v) => v / 1073741824 },
  { id: "tb", label: "Terabyte", symbol: "TB", toBase: (v) => v * 1099511627776, fromBase: (v) => v / 1099511627776 },
  { id: "pb", label: "Petabyte", symbol: "PB", toBase: (v) => v * 1.126e15, fromBase: (v) => v / 1.126e15 },
  { id: "kbit", label: "Kilobit", symbol: "Kbit", toBase: (v) => v * 125, fromBase: (v) => v / 125 },
  { id: "mbit", label: "Megabit", symbol: "Mbit", toBase: (v) => v * 125000, fromBase: (v) => v / 125000 },
  { id: "gbit", label: "Gigabit", symbol: "Gbit", toBase: (v) => v * 125000000, fromBase: (v) => v / 125000000 },
];
