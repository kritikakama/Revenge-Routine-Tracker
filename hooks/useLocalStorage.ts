import { useState, useEffect } from "react";

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T) => void] {
  // 1️⃣ Start with initial value only
  const [value, setValue] = useState<T>(initialValue);

  // 2️⃣ Load from localStorage on client only
  useEffect(() => {
    try {
      const jsonValue = localStorage.getItem(key);
      if (jsonValue != null) {
        setValue(JSON.parse(jsonValue));
      }
    } catch (err) {
      console.error("Error reading localStorage", err);
    }
  }, [key]);

  // 3️⃣ Save to localStorage whenever value changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error("Error writing localStorage", err);
    }
  }, [key, value]);

  return [value, setValue];
}
