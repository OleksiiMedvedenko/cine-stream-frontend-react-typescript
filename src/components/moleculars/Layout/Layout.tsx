// Layout.tsx
import { Box, Container } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import React from "react";
import TopBar from "../TopBar/TopBar";

interface LayoutProps {
  children: React.ReactNode;
  toggleTheme: () => void;
  currentMode: "light" | "dark";
  onLanguageChange: (lng: string) => void;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  toggleTheme,
  currentMode,
  onLanguageChange,
}) => {
  const theme = useTheme(); // Get the current theme

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.default,
      }}
    >
      <Box sx={{ paddingX: 2, paddingY: 2 }}>
        <TopBar
          toggleTheme={toggleTheme}
          currentMode={currentMode}
          onLanguageChange={onLanguageChange}
        />
      </Box>
      <Box
        sx={{
          backgroundColor: theme.palette.background.default,
          minHeight: "100vh", // Make sure it covers the entire height
          paddingY: 4,
        }}
      >
        <Container maxWidth="lg">{children}</Container>
      </Box>
    </Box>
  );
};

export default Layout;
