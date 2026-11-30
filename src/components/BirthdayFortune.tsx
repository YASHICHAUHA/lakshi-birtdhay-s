"use client";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CasinoIcon from "@mui/icons-material/Casino";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { fireGentleSparkles } from "../lib/confetti";

interface FortuneItem {
  badge: string;
  title: string;
  description: string;
}

const FORTUNES: FortuneItem[] = [
  {
    badge: "✨ Main Character Energy",
    title: "Your Best Glow-Up Year Yet",
    description:
      "Age 17 brings big confidence, glowing photos, and moments where everything just clicks into place.",
  },
  {
    badge: "🍓 Sweet Treat Forecast",
    title: "Unlimited Ice Cream & Cake Days",
    description:
      "Your big sister officially owes you extra birthday treats whenever you ask this year!",
  },
  {
    badge: "👑 Dream Chaser",
    title: "Big Wins On The Way",
    description:
      "Your hard work and bright mind are going to surprise everyone — especially yourself.",
  },
  {
    badge: "🎀 Pure Soft Aesthetic",
    title: "Good Hair & Great Moods",
    description:
      "365 days of effortless style, happy playlists, and zero bad vibes allowed near Lakshi.",
  },
  {
    badge: "💗 Lucky Star",
    title: "Surrounded By Real Love",
    description:
      "Your family and true friends will always be your loudest cheering squad through chapter 17.",
  },
];

export function BirthdayFortune() {
  const [index, setIndex] = useState(0);
  const current = FORTUNES[index];

  const handleSpinFortune = () => {
    setIndex((prev) => (prev + 1) % FORTUNES.length);
    fireGentleSparkles();
  };

  return (
    <Box
      component="section"
      id="fortune"
      sx={{ position: "relative", zIndex: 1, py: 6, px: 2 }}
    >
      <Container maxWidth="md" disableGutters>
        <Paper
          elevation={0}
          sx={{
            borderRadius: { xs: "28px", sm: "36px" },
            p: { xs: 3.5, sm: 6 },
            textAlign: "center",
            background:
              "linear-gradient(135deg, rgba(255,232,242,0.92) 0%, rgba(255,250,252,0.95) 55%, rgba(255,222,236,0.92) 100%)",
            border: "1.5px solid #F7B7D1",
            boxShadow: "0 20px 50px -22px rgba(216, 59, 120, 0.25)",
          }}
        >
          <Stack spacing={2} sx={{ alignItems: "center" }}>
            <Chip
              icon={<AutoAwesomeIcon sx={{ color: "#B52B65 !important" }} />}
              label="CHAPTER 17 VIBE CHECK"
              size="small"
              sx={{
                bgcolor: "#FFFFFF",
                color: "#B52B65",
                border: "1px solid #F7B5CF",
                letterSpacing: "0.14em",
              }}
            />

            <Typography
              variant="h2"
              sx={{ fontSize: { xs: "2rem", sm: "2.8rem" }, color: "text.primary" }}
            >
              Lakshi&apos;s 17th Year Fortune
            </Typography>

            <Paper
              elevation={0}
              sx={{
                width: "100%",
                maxWidth: 540,
                mt: 1,
                p: { xs: 3, sm: 4 },
                borderRadius: "24px",
                bgcolor: "rgba(255,255,255,0.88)",
                border: "1px solid #FAD2E2",
              }}
            >
              <Chip
                label={current.badge}
                size="small"
                sx={{ bgcolor: "#FFE6F0", color: "#9F1F56", mb: 1.5 }}
              />
              <Typography
                sx={{
                  fontFamily: "var(--font-script), cursive",
                  fontSize: { xs: "2rem", sm: "2.45rem" },
                  color: "#C2185B",
                  lineHeight: 1.15,
                }}
              >
                {current.title}
              </Typography>
              <Typography
                variant="body1"
                sx={{ mt: 1.25, color: "text.secondary", lineHeight: 1.7 }}
              >
                {current.description}
              </Typography>
            </Paper>

            <Button
              variant="contained"
              color="primary"
              size="large"
              startIcon={<CasinoIcon />}
              onClick={handleSpinFortune}
              sx={{ mt: 1 }}
            >
              Reveal Next Year-17 Blessing
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
