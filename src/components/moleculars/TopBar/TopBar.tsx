// components/moleculars/TopBar/TopBar.tsx
import AccountCircle from "@mui/icons-material/AccountCircle";
import EmojiNatureIcon from "@mui/icons-material/EmojiNature"; // Import Cartoon icon
import InfoIcon from "@mui/icons-material/Info"; // Import About icon
import LanguageIcon from "@mui/icons-material/Language"; // Import the Language icon
import LiveTvIcon from "@mui/icons-material/LiveTv"; // Import Serial icon
import MovieIcon from "@mui/icons-material/Movie"; // Import Movie icon
import NightsStayIcon from "@mui/icons-material/NightsStay";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import {
  AppBar,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Switch,
  Toolbar,
  Typography,
} from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

interface TopBarProps {
  toggleTheme: () => void;
  currentMode: "light" | "dark";
  onLanguageChange: (lng: string) => void;
}

const TopBar: React.FC<TopBarProps> = ({
  toggleTheme,
  currentMode,
  onLanguageChange,
}) => {
  const { t } = useTranslation();

  // Language menu state
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleLanguageMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLanguageMenuClose = (lng: string) => {
    onLanguageChange(lng);
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <AppBar position="static" sx={{ borderRadius: 2 }}>
      <Toolbar>
        <Box
          component={Link}
          to="/"
          sx={{
            display: "flex",
            alignItems: "center",
            marginRight: 2,
            transition: "transform 0.3s ease",
            "&:hover": {
              transform: "scale(1.1)",
            },
          }}
        >
          <MovieIcon
            sx={{
              color: currentMode === "dark" ? "#FFD700" : "#FF6347",
              fontSize: 30,
            }}
          />
        </Box>

        <Typography
          component={Link}
          to="/"
          variant="h5"
          sx={{
            flexGrow: 1,
            fontFamily: "Arial, sans-serif",
            fontWeight: 600,
            color: currentMode === "dark" ? "#FFD700" : "#FF6347",
            textDecoration: "none",
            transition: "color 0.3s ease",
            display: "inline-block",
            "& span": {
              display: "inline-block",
              transition: "transform 0.3s ease, opacity 0.3s ease",
              opacity: 0,
              transform: "translateY(-20px)",
            },
            "&:hover span": {
              opacity: 1,
              transform: "translateY(0)",
            },
          }}
        >
          {t("Cine Stream")
            .split("")
            .map((char, index) => (
              <span key={index} style={{ transitionDelay: `${index * 50}ms` }}>
                {char}
              </span>
            ))}
        </Typography>

        <Button
          color="inherit"
          component={Link}
          to="/movies"
          startIcon={<MovieIcon />}
        >
          {t("movies")}
        </Button>
        <Button
          color="inherit"
          component={Link}
          to="/cartoons"
          startIcon={<EmojiNatureIcon />}
        >
          {t("cartoons")}
        </Button>
        <Button
          color="inherit"
          component={Link}
          to="/serials"
          startIcon={<LiveTvIcon />}
        >
          {t("serials")}
        </Button>
        <Button
          color="inherit"
          component={Link}
          to="/about"
          startIcon={<InfoIcon />}
        >
          {t("about")}
        </Button>

        {/* Theme Toggle Switch */}
        <Switch
          checked={currentMode === "dark"}
          onChange={toggleTheme}
          color="default"
          inputProps={{ "aria-label": "theme toggle switch" }}
        />
        {currentMode === "dark" ? (
          <NightsStayIcon sx={{ color: "white" }} />
        ) : (
          <WbSunnyIcon sx={{ color: "yellow" }} />
        )}

        <IconButton color="inherit" onClick={handleLanguageMenuClick}>
          <LanguageIcon />
        </IconButton>
        <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
          <MenuItem onClick={() => handleLanguageMenuClose("en")}>
            English
          </MenuItem>
          <MenuItem onClick={() => handleLanguageMenuClose("pl")}>
            Polski
          </MenuItem>
          <MenuItem onClick={() => handleLanguageMenuClose("ua")}>
            Українська
          </MenuItem>
        </Menu>

        <IconButton
          color="inherit"
          onClick={() => alert("Login functionality here")}
        >
          <AccountCircle sx={{ width: 30, height: 30 }} />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;
