import { createContext, useContext, useMemo, useState } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const value = useMemo(
    () => ({ isGenerating, setIsGenerating, error, setError }),
    [isGenerating, error]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}
