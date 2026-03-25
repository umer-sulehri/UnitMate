// src/hooks/useConverter.ts
"use client";
import { useState, useCallback, useEffect } from "react";
import { convertUnit, categories } from "@/lib/conversions";
import { formatNumber } from "@/lib/utils";

export function useConverter(initialCategoryId: string = "length") {
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [fromUnitId, setFromUnitId] = useState<string>(() => {
    const cat = categories.find((c) => c.id === initialCategoryId);
    return cat?.units[0]?.id ?? "";
  });
  const [toUnitId, setToUnitId] = useState<string>(() => {
    const cat = categories.find((c) => c.id === initialCategoryId);
    return cat?.units[1]?.id ?? "";
  });
  const [inputValue, setInputValue] = useState<string>("1");

  const category = categories.find((c) => c.id === categoryId);

  const numericInput = parseFloat(inputValue) || 0;
  const result = convertUnit(numericInput, fromUnitId, toUnitId, categoryId);

  const fromUnit = category?.units.find((u) => u.id === fromUnitId);
  const toUnit = category?.units.find((u) => u.id === toUnitId);

  const formula = fromUnit && toUnit
    ? `1 ${fromUnit.symbol} = ${formatNumber(convertUnit(1, fromUnitId, toUnitId, categoryId))} ${toUnit.symbol}`
    : "";

  const handleSwap = useCallback(() => {
    setFromUnitId(toUnitId);
    setToUnitId(fromUnitId);
    setInputValue(result !== 0 ? formatNumber(result) : "0");
  }, [fromUnitId, toUnitId, result]);

  const handleCategoryChange = useCallback((newCatId: string) => {
    setCategoryId(newCatId);
    const newCat = categories.find((c) => c.id === newCatId);
    setFromUnitId(newCat?.units[0]?.id ?? "");
    setToUnitId(newCat?.units[1]?.id ?? "");
    setInputValue("1");
  }, []);

  // Sync internal state when prop changes
  useEffect(() => {
    handleCategoryChange(initialCategoryId);
  }, [initialCategoryId, handleCategoryChange]);

  return {
    categoryId,
    setCategoryId: handleCategoryChange,
    fromUnitId,
    setFromUnitId,
    toUnitId,
    setToUnitId,
    inputValue,
    setInputValue,
    result,
    formattedResult: formatNumber(result),
    formula,
    category,
    fromUnit,
    toUnit,
    handleSwap,
  };
}
