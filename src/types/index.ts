// src/types/index.ts

export interface UnitDef {
  id: string;
  label: string;
  symbol: string;
  toBase: (v: number) => number;
  fromBase: (v: number) => number;
}

export interface UnitCategory {
  id: string;
  label: string;
  icon: string;
  color: string;
  units: UnitDef[];
}

export interface ConversionResult {
  value: number;
  formatted: string;
  formula: string;
}

export interface HistoryItem {
  id: string;
  category: string;
  fromUnit: string;
  toUnit: string;
  fromValue: number;
  toValue: number;
  timestamp: number;
}

export interface CurrencyRate {
  [code: string]: number;
}

export interface CurrencyInfo {
  code: string;
  name: string;
  flag: string;
  symbol: string;
}
