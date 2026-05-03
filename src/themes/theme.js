// theme.js
import { createTheme } from "@mui/material/styles";

const colors = {
  dark: {
    primary: "#6200ea", // A deep purple
    secondary: "#03dac5", // A teal color
    background: "#121212", // Dark background
    textPrimary: "#ffffff", // White text
    textSecondary: "#e0e0e0", // Light gray text
  },
  light: {
    primary: "#6200ea", // Same deep purple for consistency
    secondary: "#03dac5", // Same teal color for consistency
    background: "#f5f5f5", // Light gray background
    textPrimary: "#000000", // Black text
    textSecondary: "#555555", // Dark gray text
  },
};

const createAppTheme = (mode) => {
  return createTheme({
    palette: {
      mode,
      primary: {
        main: colors[mode].primary,
      },
      secondary: {
        main: colors[mode].secondary,
      },
      background: {
        default: colors[mode].background,
      },
      text: {
        primary: colors[mode].textPrimary,
        secondary: colors[mode].textSecondary,
      },
    },
    typography: {
      h1: {
        fontSize: "2rem",
        fontWeight: 700,
        color: colors[mode].textPrimary,
      },
      body1: {
        fontSize: "1rem",
        color: colors[mode].textSecondary,
      },
      button: {
        textTransform: "none",
        fontFamily: 'Arial, sans-serif', // Specify a font for buttons
      },
      h6: {
        fontFamily: 'Arial, sans-serif', // Specify a font for headings
      },
    },
  });
};

export { colors, createAppTheme };

