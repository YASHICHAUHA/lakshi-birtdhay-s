"use client";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import FavoriteIcon from "@mui/icons-material/Favorite";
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
import { playCutePopSound } from "../lib/birthdayAudio";
import { fireGentleSparkles } from "../lib/confetti";
import { PinkRibbonBow } from "./PinkRibbonBow";

interface ScrapbookNote {
  id: string;
  emoji: string;
  title: string;
  story: string;
}

const SCRAPBOOK_NOTES: ScrapbookNote[] = [
  {
    id: "m1",
    emoji: "🤞💗",
    title: "Hamesha Teri Side Lungi",
    story:
      "Chahe koi bhi situation ho, tu kabhi akeli nahi hai. Teri Didi hamesha teri sabse badi supporter, secret keeper, aur best friend rahegi.",
  },
  {
    id: "m2",
    emoji: "📚✨",
    title: "Meri Cute Little Teacher",
    story:
      "Bachpan me saath school jaana aur tera mujhse SST sunna — aaj bhi jab woh din yaad aate hain toh dil khush ho jaata hai!",
  },
  {
    id: "m3",
    emoji: "🛍️🍦",
    title: "17th Year Promises",
    story:
      "Is saal sirf khushiyan, top marks, dher saari shopping, aur Kurkure + ice cream treats — kyunki tu mere liye bahut special hai!",
  },
];

const SISTER_PHOTOS = [
  {
    src: "/photos/lakshi-7.jpg",
    label: "Didi & Lakshi — Mirror Hugs 💗",
    pos: "center 62%",
  },
  {
    src: "/photos/lakshi-4.jpg",
    label: "Festive Queens Together 👑",
    pos: "center 45%",
  },
  {
    src: "/photos/lakshi-5.jpg",
    label: "Desi Glow & Smiles ✨",
    pos: "center 45%",
  },
  {
    src: "/photos/lakshi-6.jpg",
    label: "Sweet 17 Glow 🌷",
    pos: "center 25%",
  },
];

export function ChildhoodMemories() {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [hugCount, setHugCount] = useState(17);

  const activePhoto = SISTER_PHOTOS[photoIdx];

  const handleSendHug = () => {
    setHugCount((prev) => prev + 1);
    playCutePopSound();
    fireGentleSparkles();
  };

  return (
    <Box
      component="section"
      id="childhood-memories"
      sx={{ position: "relative", zIndex: 1, py: 6, px: 2 }}
    >
      <Container maxWidth="lg" disableGutters>
        <Stack
          spacing={1.5}
          sx={{ mb: 4, alignItems: "center", textAlign: "center" }}
        >
          <Chip
            icon={<AutoStoriesIcon sx={{ color: "#B52B65 !important" }} />}
            label="BIG SISTER'S SCRAPBOOK"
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
            Little Moments, Forever Us
          </Typography>
          <Typography
            variant="body1"
            sx={{ maxWidth: 620, color: "text.secondary" }}
          >
            Some bonds don&apos;t need words &mdash; just a lifetime of sister
            promises, inside jokes, and endless hugs.
          </Typography>
        </Stack>

        <Grid container spacing={3.5} sx={{ alignItems: "center" }}>
          {/* Left Sister Photo Scrapbook Card */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Paper
              elevation={0}
              sx={{
                position: "relative",
                borderRadius: "32px",
                p: 2.5,
                pt: 3,
                background:
                  "linear-gradient(155deg, #FFE6F0 0%, #FFFFFF 55%, #FFDCEB 100%)",
                border: "2px solid #FFFFFF",
                boxShadow: "0 22px 50px -20px rgba(216, 59, 120, 0.3)",
                textAlign: "center",
              }}
            >
              <Box
                sx={{
                  mt: -5.5,
                  mb: 1.5,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <PinkRibbonBow className="h-11 w-18 drop-shadow-sm" />
              </Box>

              <Box
                onClick={() =>
                  setPhotoIdx((prev) => (prev + 1) % SISTER_PHOTOS.length)
                }
                sx={{
                  position: "relative",
                  height: { xs: 330, sm: 450 },
                  borderRadius: "22px",
                  overflow: "hidden",
                  border: "3px solid #FFFFFF",
                  cursor: "pointer",
                  bgcolor: "#FFF0F6",
                  boxShadow: "0 12px 26px -12px rgba(216, 59, 120, 0.28)",
                }}
              >
                <Box
                  component="img"
                  src={activePhoto.src}
                  alt={activePhoto.label}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: activePhoto.pos,
                    transition: "transform 280ms ease",
                    "&:hover": { transform: "scale(1.03)" },
                  }}
                />
                <Chip
                  icon={<AutoAwesomeIcon sx={{ color: "#E75480 !important" }} />}
                  label="Tap to Switch Photo"
                  size="small"
                  sx={{
                    position: "absolute",
                    bottom: 10,
                    right: 10,
                    bgcolor: "rgba(255,255,255,0.92)",
                    color: "#9F1F56",
                    fontSize: "0.7rem",
                  }}
                />
              </Box>

              <Typography
                sx={{
                  mt: 2,
                  fontFamily: "var(--font-script), cursive",
                  fontSize: "1.65rem",
                  color: "#B52B65",
                  lineHeight: 1.2,
                }}
              >
                {activePhoto.label}
              </Typography>

              <Button
                variant="contained"
                color="primary"
                size="medium"
                startIcon={<FavoriteIcon />}
                onClick={handleSendHug}
                sx={{ mt: 2 }}
              >
                Send Sister Hug ({hugCount})
              </Button>
            </Paper>
          </Grid>

          {/* Right Scrapbook Cards */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack spacing={2.25}>
              {SCRAPBOOK_NOTES.map((note) => (
                <Card
                  key={note.id}
                  elevation={0}
                  sx={{
                    borderRadius: "24px",
                    bgcolor: "rgba(255, 255, 255, 0.88)",
                    border: "1px solid #F6C9DB",
                    boxShadow: "0 14px 34px -24px rgba(216, 59, 120, 0.32)",
                    transition: "transform 200ms ease",
                    "&:hover": { transform: { md: "translateX(4px)" } },
                  }}
                >
                  <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
                    <Stack
                      direction="row"
                      spacing={1.25}
                      sx={{ alignItems: "center", mb: 0.75 }}
                    >
                      <Chip
                        label={note.emoji}
                        size="small"
                        sx={{ bgcolor: "#FFE4EE", fontSize: "0.85rem" }}
                      />
                      <Typography
                        sx={{
                          fontFamily: "var(--font-script), cursive",
                          fontSize: "1.75rem",
                          color: "#9F1F56",
                          lineHeight: 1.15,
                        }}
                      >
                        {note.title}
                      </Typography>
                    </Stack>
                    <Typography
                      sx={{
                        color: "text.secondary",
                        lineHeight: 1.75,
                        fontSize: "0.96rem",
                      }}
                    >
                      {note.story}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
