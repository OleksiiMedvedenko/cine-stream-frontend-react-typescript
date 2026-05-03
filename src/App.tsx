import { ThemeProvider } from "@mui/material/styles";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Routes, useLocation } from "react-router-dom";
import { AppProvider } from "./AppContext";
import AppRoutes from "./AppRoutes";
import Layout from "./components/moleculars/Layout/Layout";
import "./configs/i18n";
import i18n from "./configs/i18n";
import "./styles/global.css";
import { createAppTheme } from "./themes/theme";

function App() {
  const location = useLocation();
  const [mode, setMode] = useState<"light" | "dark">("dark");

  const toggleTheme = () => {
    setMode((prevMode) => (prevMode === "dark" ? "light" : "dark"));
  };

  const handleLanguageChange = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <ThemeProvider theme={createAppTheme(mode)}>
      <AppProvider>
        <AnimatePresence mode="wait" key={"testani"}>
          <Layout
            toggleTheme={toggleTheme}
            currentMode={mode}
            onLanguageChange={handleLanguageChange}
          >
            <Routes location={location} key={location.pathname}>
              {AppRoutes()}
            </Routes>
          </Layout>
        </AnimatePresence>
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;
