"use client";

import { createTheme } from "@mui/material/styles";

export const pinkTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#E75480",
      light: "#FFB3D1",
      dark: "#B52B65",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#F48FB1",
      light: "#FFE4EE",
      dark: "#9F1F56",
      contrastText: "#4A153B",
    },
    background: {
      default: "#FFF7FA",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#4A153B",
      secondary: "#7A4465",
    },
  },
  shape: {
    borderRadius: 20,
  },
  typography: {
    fontFamily: "var(--font-sans), 'Plus Jakarta Sans', sans-serif",
    h1: {
      fontFamily: "var(--font-serif), 'Cormorant Garamond', serif",
      fontWeight: 700,
    },
    h2: {
      fontFamily: "var(--font-serif), 'Cormorant Garamond', serif",
      fontWeight: 700,
    },
    h3: {
      fontFamily: "var(--font-serif), 'Cormorant Garamond', serif",
      fontWeight: 700,
    },
    h4: {
      fontFamily: "var(--font-serif), 'Cormorant Garamond', serif",
      fontWeight: 600,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          paddingInline: 22,
          paddingBlock: 10,
          boxShadow: "none",
          transition:
            "transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease",
          "&:hover": {
            boxShadow: "0 10px 24px -8px rgba(216, 59, 120, 0.35)",
          },
        },
        contained: {
          background:
            "linear-gradient(135deg, #F472B6 0%, #E75480 55%, #D83B78 100%)",
        },
        outlined: {
          borderColor: "#F3A8C7",
          backgroundColor: "rgba(255, 255, 255, 0.88)",
          "&:hover": {
            borderColor: "#E75480",
            backgroundColor: "#FFF0F6",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          border: "1px solid rgba(244, 165, 198, 0.45)",
          backgroundColor: "rgba(255, 255, 255, 0.82)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 16px 40px -20px rgba(216, 59, 120, 0.22)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 9999,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 16,
            backgroundColor: "#FFFFFF",
            "& fieldset": {
              borderColor: "#F5BFD6",
            },
            "&:hover fieldset": {
              borderColor: "#E75480",
            },
          },
        },
      },
    },
  },
});
