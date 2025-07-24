import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

type Translations = Record<string, string>;

interface TranslationContextType {
  t: (key: string) => string;
  loading: boolean;
  error: string | null;
}

const TranslationContext = createContext<TranslationContextType>({
  t: (key) => key,
  loading: true,
  error: null,
});

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [translations, setTranslations] = useState<Translations>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get<Translations>("https://admin.samireeliyeva.az/api/v1/translations", {
        headers: {
          "X-Accept-Language": "az",
          Accept: "application/json",
        },
      })
      .then((res) => setTranslations(res.data))
      .catch((err) => {
        console.error("Translations not given", err);
        setError("Translations is error");
      })
      .finally(() => setLoading(false));
  }, []);

  const t = (key: string) => translations[key] || key;

  return (
    <TranslationContext.Provider value={{ t, loading, error }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslate = () => useContext(TranslationContext);
