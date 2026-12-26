import { useEffect, useState } from "react";
import type { Stats } from "../types/Stats";
import { getStats } from "../services/api";

export function useStats() {

  const [stats, setStats] = useState<Stats[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getStats()
      .then(setStats)
      .catch(error => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  return { stats, loading, error };

}