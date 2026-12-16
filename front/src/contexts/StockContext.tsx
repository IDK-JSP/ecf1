// context/StockContext.tsx
import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { getData } from "../api/getData.tsx";
import type { StockItem } from "../components/StockCard.tsx";

type StockContextType = {
  stocks: StockItem[];
  getStock: () => Promise<void>;
};

const StockContext = createContext<StockContextType | null>(null);

export function StockProvider({ children }: { children: ReactNode }) {
  const [stocks, setStocks] = useState<StockItem[]>([]);

  const getStock = async () => {
    const res = await getData("/stock");
    if (res.success) setStocks(res.data);
  };

  useEffect(() => {
    getStock();
  }, []);

  return (
    <StockContext.Provider value={{ stocks, getStock }}>
      {children}
    </StockContext.Provider>
  );
}

export function useStock() {
  const context = useContext(StockContext);
  if (!context)
    throw new Error("useStock doit être utilisé dans un StockProvider");
  return context;
}
