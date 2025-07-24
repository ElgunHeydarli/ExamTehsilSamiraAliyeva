import React from "react";
import Home from "./pages/home/Home";
import { useTranslate } from "./hooks/useTranslationContext";
import Loader from "./ui/Loader";

const App: React.FC = () => {
  const { loading } = useTranslate();

  if (loading) return <Loader />;
  return (
    <main className="app">
      <Home />
    </main>
  );
};

export default App;
