import { useEffect, useState } from "react";

export function useData<T>(fetchData: () => Promise<T[]>) {

  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetchData()
      .then(setData)
      .catch(error => setError(error.message))
      .finally(() => setLoading(false));
  }, [fetchData]);

  return { data, loading, error };

}