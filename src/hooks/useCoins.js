
import { useState, useEffect, useCallback } from "react";
import { getCoinBalance } from "../services/coinServise";

export function useCoins(user) {
  const [coins, setCoins] = useState(0);
  const [coinsLoading, setCoinsLoading] = useState(false);

  const refreshCoins = useCallback(async () => {
    if (!user) {
      setCoins(0);
      return;
    }

    try {
      setCoinsLoading(true);
      const balance = await getCoinBalance();
      setCoins(balance);
    } catch (error) {
      console.error("Failed to fetch coin balance:", error);
    } finally {
      setCoinsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refreshCoins();
  }, [refreshCoins]);

  return { coins, refreshCoins, coinsLoading };
}

export default useCoins;
