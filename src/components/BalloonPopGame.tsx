"use client";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CelebrationIcon from "@mui/icons-material/Celebration";
import ReplayIcon from "@mui/icons-material/Replay";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { playCutePopSound } from "../lib/birthdayAudio";
import { fireGentleSparkles, fireSweet17Confetti } from "../lib/confetti";

interface BalloonData {
  id: number;
  color: string;
  highlight: string;
  surprise: string;
}

const BALLOONS: BalloonData[] = [
  { id: 1, color: "#FF8FB8", highlight: "#FFC4DA", surprise: "Sweet 17 Queen 👑" },
  { id: 2, color: "#F472B6", highlight: "#FBCFE8", surprise: "Endless Smiles 😊" },
  { id: 3, color: "#FB7185", highlight: "#FECDD3", surprise: "Extra Ice Cream 🍦" },
  { id: 4, color: "#F9A8D4", highlight: "#FCE7F3", surprise: "Dream Big Always ✨" },
  { id: 5, color: "#EC4899", highlight: "#F9A8D4", surprise: "Zero Bad Days 🌈" },
  { id: 6, color: "#F06292", highlight: "#F8BBD0", surprise: "Best Little Sis 💗" },
  { id: 7, color: "#E9B97D", highlight: "#FBE5C8", surprise: "Golden Luck 2026 🌟" },
  { id: 8, color: "#FF85B3", highlight: "#FFD1E3", surprise: "Momos Treat Soon 🥟" },
  { id: 9, color: "#F48FB1", highlight: "#FCE4EC", surprise: "Pure Magic 🎀" },
  { id: 10, color: "#EC6A9A", highlight: "#FBCFE8", surprise: "Top Exam Wins 📚" },
  { id: 11, color: "#FF9EC2", highlight: "#FFE4EE", surprise: "Always Glowing 🌸" },
  { id: 12, color: "#E75480", highlight: "#FFB3D1", surprise: "Forever Loved 💞" },
  { id: 13, color: "#F598B9", highlight: "#FFD9E8", surprise: "Boss Lady Energy 💅" },
  { id: 14, color: "#F082AC", highlight: "#FFD6E8", surprise: "Loyal Friends 👯‍♀️" },
  { id: 15, color: "#E9B97D", highlight: "#FFF1DA", surprise: "Big Surprises 🎁" },
  { id: 16, color: "#F472B6", highlight: "#FFE0EC", surprise: "100% Iconic 📸" },
  { id: 17, color: "#D83B78", highlight: "#FF9EC2", surprise: "Happy 17th Lakshi! 🎂" },
];

export function BalloonPopGame() {
  const [poppedIds, setPoppedIds] = useState<number[]>([]);

  const handlePop = (id: number) => {
    if (poppedIds.includes(id)) return;
    playCutePopSound();
    const next = [...poppedIds, id];
    setPoppedIds(next);
    if (next.length === BALLOONS.length) {
      fireSweet17Confetti();
    } else {
      fireGentleSparkles();
    }
  };

  const handleReset = () => {
    setPoppedIds([]);
  };

  return (
    <Box
      component="section"
      id="balloons"
      sx={{ position: "relative", zIndex: 1, py: 6, px: 2 }}
    >
      <Container maxWidth="lg" disableGutters>
        <Paper
          elevation={0}
          sx={{
            borderRadius: { xs: "26px", sm: "36px" },
            p: { xs: 2.25, sm: 6 },
            bgcolor: "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(244, 165, 198, 0.5)",
            boxShadow: "0 20px 50px -22px rgba(216, 59, 120, 0.24)",
          }}
        >
          <Stack
            spacing={1.5}
            sx={{ mb: 4, alignItems: "center", textAlign: "center" }}
          >
            <Chip
              icon={<CelebrationIcon sx={{ color: "#B52B65 !important" }} />}
              label="MINI BIRTHDAY GAME"
              size="small"
              sx={{
                bgcolor: "#FFE4EE",
                color: "#B52B65",
                letterSpacing: "0.14em",
                px: 1,
              }}
            />
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: "2rem", sm: "3rem" }, color: "text.primary" }}
            >
              Pop All 17 Birthday Balloons!
            </Typography>
            <Typography
              variant="body1"
              sx={{ maxWidth: 560, color: "text.secondary" }}
            >
              Every pastel balloon hides a special Sweet-17 blessing or surprise
              for Lipika. Tap to pop them!
            </Typography>

            <Stack
              direction="row"
              spacing={1.5}
              sx={{ pt: 1, alignItems: "center" }}
            >
              <Chip
                icon={<AutoAwesomeIcon sx={{ color: "#E75480 !important" }} />}
                label={`${poppedIds.length} / 17 Balloons Popped`}
                sx={{ bgcolor: "#FFF0F6", color: "#9F1F56", border: "1px solid #F7BDD4" }}
              />
              {poppedIds.length > 0 && (
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<ReplayIcon />}
                  onClick={handleReset}
                >
                  Inflate Again
                </Button>
              )}
            </Stack>
          </Stack>

          <Grid container spacing={2} sx={{ justifyContent: "center" }}>
            {BALLOONS.map((b, idx) => {
              const isPopped = poppedIds.includes(b.id);
              return (
                <Grid key={b.id} size={{ xs: 4, sm: 3, md: 2 }}>
                  <Box
                    onClick={() => handlePop(b.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handlePop(b.id);
                      }
                    }}
                    aria-label={
                      isPopped
                        ? `Balloon ${b.id} popped: ${b.surprise}`
                        : `Pop balloon ${b.id}`
                    }
                    sx={{
                      minHeight: { xs: 112, sm: 126 },
                      height: "100%",
                      borderRadius: "20px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: isPopped ? "default" : "pointer",
                      bgcolor: isPopped ? "#FFF4F8" : "transparent",
                      border: isPopped
                        ? "1.5px dashed #F48FB1"
                        : "1px solid transparent",
                      p: { xs: 0.75, sm: 1 },
                      textAlign: "center",
                      transition: "transform 180ms ease, background-color 200ms ease",
                      "&:hover": isPopped ? {} : { transform: "scale(1.08)" },
                    }}
                  >
                    {!isPopped ? (
                      <Box
                        sx={{
                          animation: `floatSlow ${3.2 + (idx % 4) * 0.5}s ease-in-out infinite`,
                        }}
                      >
                        <svg
                          viewBox="0 0 70 96"
                          className="h-auto w-13 sm:w-16"
                          aria-hidden="true"
                        >
                          <path
                            d="M35 68 Q31 78 36 86 T34 95"
                            stroke="#D48CA8"
                            strokeWidth="1.6"
                            fill="none"
                          />
                          <ellipse
                            cx="35"
                            cy="34"
                            rx="25"
                            ry="31"
                            fill={b.color}
                          />
                          <ellipse
                            cx="26"
                            cy="22"
                            rx="7"
                            ry="12"
                            transform="rotate(-18 26 22)"
                            fill={b.highlight}
                            opacity="0.7"
                          />
                          <polygon
                            points="31,64 39,64 35,70"
                            fill={b.color}
                          />
                          <text
                            x="35"
                            y="39"
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="15"
                            fontWeight="700"
                          >
                            {b.id}
                          </text>
                        </svg>
                      </Box>
                    ) : (
                      <Stack spacing={0.5} sx={{ alignItems: "center" }}>
                        <Typography
                          variant="caption"
                          sx={{ fontWeight: 700, color: "#D83B78" }}
                        >
                          #{b.id} POP!
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: 600,
                            color: "text.primary",
                            lineHeight: 1.3,
                          }}
                        >
                          {b.surprise}
                        </Typography>
                      </Stack>
                    )}
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}
