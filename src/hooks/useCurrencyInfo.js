import { useEffect, useState } from "react";

function useCurrencyInfo(baseCurrency) {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!baseCurrency) return;
    setLoading(true);

    fetch(`https://open.er-api.com/v6/latest/${baseCurrency}`)
      .then((res) => res.json())
      .then((res) => {
        if (res && res.rates) {
          setData(res.rates);
        } else {
          setData({});
        }
      })
      .catch((err) => {
        console.error("Currency API Error:", err);
        setData({});
      })
      .finally(() => setLoading(false));
  }, [baseCurrency]);

  return { data, loading };
}

export default useCurrencyInfo;
