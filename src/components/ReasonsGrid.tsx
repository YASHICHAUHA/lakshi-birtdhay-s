"use client";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FavoriteIcon from "@mui/icons-material/Favorite";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Collapse from "@mui/material/Collapse";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { fireGentleSparkles, fireSweet17Confetti } from "../lib/confetti";

interface ReasonItem {
  num: number;
  title: string;
  note: string;
  emoji: string;
}

const REASONS: ReasonItem[] = [
  { num: 1, emoji: "🌸", title: "Your Contagious Smile", note: "One genuine smile from you can flip the whole house mood to happy." },
  { num: 2, emoji: "📚", title: "Meri Bachpan Ki SST Teacher", note: "Exam ke time bilkul teacher ban kar mujhse SST sunti thi aur meri help karti thi!" },
  { num: 3, emoji: "🧡", title: "Sharing Your Kurkure With Me", note: "Main apna Kurkure pehle kha leti thi, aur tu phir bhi apna Kurkure mujhe de deti thi." },
  { num: 4, emoji: "🫖", title: "Lauta Khudak Partner-in-Crime", note: "Mummy andar soti thi aur hum bahar laute se khelte the — phir tu pakdi gayi aur main bhag gayi! 😂" },
  { num: 5, emoji: "🌙", title: "“Tum Mere Ghar Nahi Aaogi” Nights", note: "Roz raat ko sone se pehle hamara woh cute bedtime game hamesha special rahega." },
  { num: 6, emoji: "🎒", title: "Saath School Jaane Ki Yaadein", note: "Har subah saath school jaana aur raaste bhar hamari non-stop baatein!" },
  { num: 7, emoji: "🌟", title: "Always Showing Up", note: "When someone needs support or a listening ear, Lakshi is right there." },
  { num: 8, emoji: "💗", title: "So Important To Me", note: "Shayad roz na bolun, par tu meri life me sabse zyada important hai." },
  { num: 9, emoji: "👑", title: "Main Character Energy", note: "Confidence looks amazing on you — keep walking tall into year 17!" },
  { num: 10, emoji: "🎶", title: "Your Music & Mood", note: "You bring life, playlists, and good energy into every room." },
  { num: 11, emoji: "🌷", title: "Kindness Without Limits", note: "You treat friends, family, and everyone around you with pure warmth." },
  { num: 12, emoji: "🔥", title: "Quiet Determination", note: "Once you set your mind to something, nothing can stop you." },
  { num: 13, emoji: "📸", title: "Photogenic Always", note: "Every birthday click and sister selfie becomes an instant favorite memory." },
  { num: 14, emoji: "🧁", title: "Best Secret Keeper", note: "Having a sister like you means having a lifelong confidante." },
  { num: 15, emoji: "✨", title: "Effortless Grace & Style", note: "Whether dressed up or chilling at home, you always carry your own glow." },
  { num: 16, emoji: "🌈", title: "Pure Positivity", note: "You find silver linings and keep everyone's spirits lifted." },
  { num: 17, emoji: "💖", title: "Simply Being Lakshi", note: "Hamara ghar tere bina adhoora hai. Happy 17th Birthday, meri jaan!" },
];

export function ReasonsGrid() {
  const [revealed, setRevealed] = useState<number[]>([1, 2, 3]);

  const toggleReason = (num: number) => {
    setRevealed((prev) => {
      if (prev.includes(num)) return prev;
      const next = [...prev, num];
      if (next.length === REASONS.length) {
        fireSweet17Confetti();
      } else {
        fireGentleSparkles();
      }
      return next;
    });
  };

  const handleRevealAll = () => {
    setRevealed(REASONS.map((r) => r.num));
    fireSweet17Confetti();
  };

  const progress = Math.round((revealed.length / REASONS.length) * 100);

  return (
    <Box
      component="section"
      id="reasons"
      sx={{ position: "relative", zIndex: 1, py: 6, px: 2 }}
    >
      <Container maxWidth="lg" disableGutters>
        <Stack
          spacing={1.5}
          sx={{ mb: 4, alignItems: "center", textAlign: "center" }}
        >
          <Chip
            icon={<AutoAwesomeIcon sx={{ color: "#B52B65 !important" }} />}
            label="17 REASONS FOR YEAR 17"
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
            Why Lipika Is Pure Magic
          </Typography>
          <Typography
            variant="body1"
            sx={{ maxWidth: 580, color: "text.secondary" }}
          >
            Tap each pastel card to unlock all 17 reasons we adore you on your
            17th birthday!
          </Typography>

          <Box sx={{ width: "100%", maxWidth: 420, pt: 1 }}>
            <Stack
              direction="row"
              sx={{
                mb: 0.75,
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                variant="caption"
                color="primary.dark"
                sx={{ fontWeight: 700 }}
              >
                {revealed.length} / {REASONS.length} Sparkles Unlocked
              </Typography>
              {revealed.length < REASONS.length && (
                <Button
                  size="small"
                  startIcon={<LockOpenIcon />}
                  onClick={handleRevealAll}
                  sx={{ py: 0.25, px: 1.5, fontSize: "0.75rem" }}
                >
                  Reveal All 17
                </Button>
              )}
            </Stack>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 10,
                borderRadius: 999,
                bgcolor: "#FFE0EC",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 999,
                  background: "linear-gradient(90deg, #F48FB1 0%, #E75480 100%)",
                },
              }}
            />
          </Box>
        </Stack>

        <Grid container spacing={2.25}>
          {REASONS.map((item) => {
            const isOpen = revealed.includes(item.num);
            return (
              <Grid key={item.num} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    borderRadius: "24px",
                    border: isOpen
                      ? "1.5px solid #F06292"
                      : "1px solid rgba(244, 165, 198, 0.55)",
                    bgcolor: isOpen
                      ? "rgba(255, 255, 255, 0.9)"
                      : "rgba(255, 240, 246, 0.72)",
                    transition: "transform 200ms ease, border-color 200ms ease",
                    "&:hover": { transform: "translateY(-3px)" },
                  }}
                >
                  <CardActionArea
                    onClick={() => toggleReason(item.num)}
                    sx={{ height: "100%", alignItems: "flex-start", display: "flex" }}
                  >
                    <CardContent sx={{ width: "100%", p: 2.75 }}>
                      <Stack
                        direction="row"
                        sx={{
                          mb: 1.25,
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Chip
                          label={`#${item.num} ${item.emoji}`}
                          size="small"
                          sx={{
                            bgcolor: isOpen ? "#FFE4EE" : "#FFFFFF",
                            color: "#9F1F56",
                            fontWeight: 700,
                          }}
                        />
                        {isOpen ? (
                          <CheckCircleIcon
                            sx={{ fontSize: 18, color: "#E75480" }}
                          />
                        ) : (
                          <FavoriteIcon
                            sx={{ fontSize: 16, color: "#F4A5C6" }}
                          />
                        )}
                      </Stack>

                      <Typography
                        variant="h6"
                        sx={{
                          fontFamily: "var(--font-serif), serif",
                          fontWeight: 700,
                          fontSize: "1.25rem",
                          color: "text.primary",
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Collapse in={isOpen}>
                        <Typography
                          variant="body2"
                          sx={{
                            mt: 1,
                            color: "text.secondary",
                            lineHeight: 1.6,
                          }}
                        >
                          {item.note}
                        </Typography>
                      </Collapse>

                      {!isOpen && (
                        <Typography
                          variant="caption"
                          sx={{
                            display: "block",
                            mt: 1,
                            fontWeight: 600,
                            color: "primary.main",
                          }}
                        >
                          Tap to unwrap reason ✨
                        </Typography>
                      )}
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
