"use client";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CakeIcon from "@mui/icons-material/Cake";
import CelebrationIcon from "@mui/icons-material/Celebration";
import FavoriteIcon from "@mui/icons-material/Favorite";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { fireSweet17Confetti } from "../lib/confetti";
import { PinkRibbonBow } from "./PinkRibbonBow";

interface HeroSectionProps {
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
}

const HERO_PHOTOS = [
  { src: "/photos/lakshi-6.jpg", pos: "center 25%" },
  { src: "/photos/lakshi-3.jpg", pos: "center 25%" },
  { src: "/photos/lakshi-7.jpg", pos: "center 62%" },
  { src: "/photos/lakshi-4.jpg", pos: "center 42%" },
];

export function HeroSection({
  isPlayingMusic,
  onToggleMusic,
}: HeroSectionProps) {
  const [photoIdx, setPhotoIdx] = useState(0);

  return (
    <Box
      component="section"
      id="top"
      sx={{ position: "relative", zIndex: 1, pt: { xs: 2.5, sm: 6 }, pb: { xs: 4, sm: 6 }, px: { xs: 1.5, sm: 2 } }}
    >
      <Container maxWidth="lg" disableGutters>
        <Paper
          elevation={0}
          sx={{
            position: "relative",
            overflow: "hidden",
            borderRadius: { xs: "26px", sm: "40px" },
            px: { xs: 2.25, sm: 6, md: 8 },
            py: { xs: 4, sm: 7, md: 8 },
            bgcolor: "rgba(255, 255, 255, 0.78)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(244, 165, 198, 0.5)",
            boxShadow: "0 24px 60px -24px rgba(216, 59, 120, 0.28)",
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              top: -70,
              left: -70,
              width: 240,
              height: 240,
              borderRadius: "50%",
              bgcolor: "rgba(255, 209, 227, 0.55)",
              filter: "blur(55px)",
              pointerEvents: "none",
            }}
          />
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              bottom: -80,
              right: -60,
              width: 280,
              height: 280,
              borderRadius: "50%",
              bgcolor: "rgba(255, 224, 236, 0.75)",
              filter: "blur(60px)",
              pointerEvents: "none",
            }}
          />

          <Grid
            container
            spacing={{ xs: 5, lg: 6 }}
            sx={{ position: "relative", alignItems: "center" }}
          >
            <Grid size={{ xs: 12, lg: 7 }}>
              <Stack
                sx={{
                  alignItems: { xs: "center", lg: "flex-start" },
                  textAlign: { xs: "center", lg: "left" },
                }}
              >
                <Chip
                  icon={
                    <WorkspacePremiumIcon sx={{ color: "#E59D5C !important" }} />
                  }
                  label="SWEET 17 CELEBRATION ✨"
                  sx={{
                    mb: 2,
                    bgcolor: "#FFF0F6",
                    color: "#B52B65",
                    border: "1px solid #F7B5CF",
                    letterSpacing: "0.14em",
                    fontSize: "0.72rem",
                    px: 1,
                  }}
                />

                <Typography
                  sx={{
                    fontFamily: "var(--font-script), cursive",
                    fontSize: { xs: "1.6rem", sm: "2.4rem" },
                    color: "primary.main",
                    lineHeight: 1.2,
                  }}
                >
                  Happy 17th Birthday, Meri Pyaari Behen
                </Typography>

                <Typography
                  variant="h1"
                  sx={{
                    mt: 1,
                    fontSize: { xs: "2.25rem", sm: "3.75rem", md: "4.2rem" },
                    lineHeight: 1.06,
                    color: "text.primary",
                  }}
                >
                  Lipika Chauhan
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,
                    fontFamily: "var(--font-script), cursive",
                    fontSize: { xs: "1.85rem", sm: "2.9rem" },
                    fontWeight: 600,
                    background:
                      "linear-gradient(90deg, #D83B78 0%, #EC6A9A 55%, #D9915B 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  &ldquo;Our Sweetest Lakshi&rdquo;
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    mt: 2.5,
                    maxWidth: 540,
                    color: "text.secondary",
                    fontSize: { xs: "0.98rem", sm: "1.08rem" },
                    lineHeight: 1.75,
                  }}
                >
                  Seventeen years of bringing sparkle, warmth, drama, laughter,
                  and pure sunshine into everyone&apos;s lives. Today is all
                  about celebrating{" "}
                  <Box
                    component="span"
                    sx={{ fontWeight: 700, color: "primary.dark" }}
                  >
                    you
                  </Box>{" "}
                  &mdash; your dreams, your glow, and the magical chapter 17
                  ahead!
                </Typography>

                <Stack
                  direction="row"
                  useFlexGap
                  sx={{
                    mt: 3.5,
                    width: { xs: "100%", sm: "auto" },
                    flexWrap: "wrap",
                    justifyContent: { xs: "center", lg: "flex-start" },
                    gap: 1.25,
                  }}
                >
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    startIcon={<CelebrationIcon />}
                    onClick={fireSweet17Confetti}
                    sx={{ width: { xs: "100%", sm: "auto" } }}
                  >
                    Pop Pink Confetti
                  </Button>

                  <Button
                    component="a"
                    href="#cake"
                    variant="outlined"
                    color="primary"
                    size="large"
                    startIcon={<CakeIcon />}
                    sx={{ flex: { xs: "1 1 140px", sm: "0 0 auto" } }}
                  >
                    Blow 17 Candles
                  </Button>

                  <Button
                    variant="outlined"
                    color="secondary"
                    size="large"
                    startIcon={<MusicNoteIcon />}
                    onClick={onToggleMusic}
                    sx={{
                      flex: { xs: "1 1 140px", sm: "0 0 auto" },
                      color: "#8C375D",
                      borderColor: "#F5C6D9",
                      bgcolor: "#FFF5F9",
                    }}
                  >
                    {isPlayingMusic ? "Pause Song" : "Happy Birthday Lakshi"}
                  </Button>
                </Stack>

                <Stack
                  direction="row"
                  spacing={3}
                  sx={{
                    mt: 4,
                    color: "#8A5575",
                    flexWrap: "wrap",
                    justifyContent: { xs: "center", lg: "flex-start" },
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={0.75}
                    sx={{ alignItems: "center" }}
                  >
                    <FavoriteIcon sx={{ fontSize: 16, color: "#F472B6" }} />
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      Turning 17 &amp; Thriving
                    </Typography>
                  </Stack>
                  <Stack
                    direction="row"
                    spacing={0.75}
                    sx={{ alignItems: "center" }}
                  >
                    <AutoAwesomeIcon sx={{ fontSize: 16, color: "#E59D5C" }} />
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      Made with Big Sister Love
                    </Typography>
                  </Stack>
                </Stack>
              </Stack>
            </Grid>

            {/* Right Keepsake Portrait Card with Real Photo */}
            <Grid size={{ xs: 12, lg: 5 }}>
              <Box
                className="animate-float-slow"
                sx={{ mx: "auto", maxWidth: 325, position: "relative" }}
              >
                <Card
                  elevation={0}
                  onClick={() =>
                    setPhotoIdx((prev) => (prev + 1) % HERO_PHOTOS.length)
                  }
                  sx={{
                    overflow: "visible",
                    borderRadius: "32px",
                    border: "2px solid #FFFFFF",
                    background:
                      "linear-gradient(180deg, #FFE6F0 0%, #FFF6FA 55%, #FFD8E8 100%)",
                    boxShadow: "0 24px 50px -15px rgba(216, 59, 120, 0.3)",
                    textAlign: "center",
                    pt: 1,
                    pb: 1.5,
                    cursor: "pointer",
                  }}
                >
                  <Box
                    sx={{
                      mt: -4.5,
                      mb: 1,
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <PinkRibbonBow className="h-12 w-20 drop-shadow-sm" />
                  </Box>

                  <CardContent sx={{ px: 2.5, pt: 0.5 }}>
                    <Box
                      sx={{
                        position: "relative",
                        borderRadius: "22px",
                        overflow: "hidden",
                        border: "3px solid #FFFFFF",
                        height: { xs: 360, sm: 410 },
                        boxShadow: "0 10px 24px -10px rgba(216, 59, 120, 0.25)",
                      }}
                    >
                      <Box
                        component="img"
                        src={HERO_PHOTOS[photoIdx].src}
                        alt="Lipika Chauhan (Lakshi) birthday spotlight"
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: HERO_PHOTOS[photoIdx].pos,
                        }}
                      />
                      <Chip
                        label="Chapter 17 👑"
                        size="small"
                        sx={{
                          position: "absolute",
                          top: 10,
                          left: 10,
                          bgcolor: "rgba(255, 255, 255, 0.92)",
                          color: "#C2185B",
                          fontWeight: 700,
                        }}
                      />
                      <Chip
                        label="Tap Photo ✨"
                        size="small"
                        sx={{
                          position: "absolute",
                          bottom: 10,
                          right: 10,
                          bgcolor: "rgba(231, 84, 128, 0.88)",
                          color: "#FFFFFF",
                          fontSize: "0.68rem",
                        }}
                      />
                    </Box>

                    <Stack
                      direction="row"
                      sx={{
                        mt: 1.75,
                        px: 0.5,
                        color: "#8E3C62",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="caption" sx={{ fontWeight: 700 }}>
                        🎀 Lipika Chauhan
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: "var(--font-script), cursive",
                          fontSize: "1.25rem",
                          color: "#C2185B",
                          fontWeight: 700,
                        }}
                      >
                        Sweet 17
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>

                <AutoAwesomeIcon
                  className="animate-sparkle"
                  sx={{
                    position: "absolute",
                    top: -10,
                    right: { xs: 2, sm: -10 },
                    fontSize: 26,
                    color: "#E9B97D",
                  }}
                />
                <FavoriteIcon
                  className="animate-sparkle"
                  sx={{
                    position: "absolute",
                    bottom: -10,
                    left: { xs: 2, sm: -10 },
                    fontSize: 24,
                    color: "#E75480",
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}
