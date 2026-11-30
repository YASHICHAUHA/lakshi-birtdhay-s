"use client";

import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CloseIcon from "@mui/icons-material/Close";
import FavoriteIcon from "@mui/icons-material/Favorite";
import SendIcon from "@mui/icons-material/Send";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { type ChangeEvent, type FormEvent, useState } from "react";
import { fireGentleSparkles } from "../lib/confetti";
import { useLocalStorageState } from "../lib/useLocalStorageState";

interface WishEntry {
  id: string;
  sender: string;
  message: string;
  liked: boolean;
}

interface PolaroidItem {
  id: string;
  title: string;
  caption: string;
  defaultSrc: string;
  rotate: string;
  objectPosition?: string;
}

const WISHES_STORAGE_KEY = "lipika-sweet17-wishes-v1";

const DEFAULT_WISHES: WishEntry[] = [
  {
    id: "w1",
    sender: "Your Sister",
    message:
      "Happy 17th Birthday Lakshi! Keep shining brighter every year — party treat toh banti hai! 🎂💗",
    liked: true,
  },
  {
    id: "w2",
    sender: "Mummy & Papa",
    message:
      "God bless our dearest Lipika with endless happiness, health, and success in everything you do.",
    liked: true,
  },
  {
    id: "w3",
    sender: "Team Lakshi",
    message:
      "May 17 bring sweet surprises, dream achievements, and non-stop laughter!",
    liked: false,
  },
];

const POLAROIDS: PolaroidItem[] = [
  {
    id: "p8",
    title: "A Little Selfie Moment",
    caption: "A soft smile worth remembering 🎀",
    defaultSrc: "/photos/lipika-selfie.jpg",
    rotate: "1.5deg",
    objectPosition: "center 38%",
  },
  {
    id: "p9",
    title: "Garden Daydream",
    caption: "A lovely day surrounded by green 🌿",
    defaultSrc: "/photos/lipika-garden.jpg",
    rotate: "-1.5deg",
    objectPosition: "center 72%",
  },
  {
    id: "p10",
    title: "Grace in Bloom",
    caption: "A moment full of grace and joy ✨",
    defaultSrc: "/photos/lipika-portrait.jpg",
    rotate: "2deg",
    objectPosition: "center 35%",
  },
  {
    id: "p11",
    title: "Butterfly Birthday",
    caption: "Birthday smiles and a little magic 🦋",
    defaultSrc: "/photos/lipika-birthday.jpg",
    rotate: "-2deg",
    objectPosition: "center 28%",
  },
  {
    id: "p1",
    title: "Car Ride Selfies",
    caption: "Two sisters, endless giggles & glow 🚗💗",
    defaultSrc: "/photos/lakshi-1.jpg",
    rotate: "-2deg",
    objectPosition: "center center",
  },
  {
    id: "p2",
    title: "Pure Sunshine",
    caption: "Best smiles when we're together ☀️",
    defaultSrc: "/photos/lakshi-2.jpg",
    rotate: "1.5deg",
    objectPosition: "center center",
  },
  {
    id: "p3",
    title: "Gym & Glow Mode",
    caption: "Cutest even mid-workout 💪🌸",
    defaultSrc: "/photos/lakshi-3.jpg",
    rotate: "-1.5deg",
    objectPosition: "center top",
  },
  {
    id: "p4",
    title: "Festive Queens",
    caption: "Desi fits & unforgettable celebrations ✨",
    defaultSrc: "/photos/lakshi-4.jpg",
    rotate: "2deg",
    objectPosition: "center 20%",
  },
  {
    id: "p5",
    title: "Grace & Smiles",
    caption: "Shining bright in pastel vibes 🎀",
    defaultSrc: "/photos/lakshi-5.jpg",
    rotate: "-1.5deg",
    objectPosition: "center 20%",
  },
  {
    id: "p6",
    title: "Classic Lakshi",
    caption: "Floral charm & main character energy 🌷",
    defaultSrc: "/photos/lakshi-6.jpg",
    rotate: "1.5deg",
    objectPosition: "center top",
  },
  {
    id: "p7",
    title: "Forever Sisters",
    caption: "No bond beats ours — Happy 17th! 👯‍♀️💖",
    defaultSrc: "/photos/lakshi-7.jpg",
    rotate: "-1deg",
    objectPosition: "center 62%",
  },
];

export function MemoriesAndWishes() {
  const [wishes, setWishes] = useLocalStorageState<WishEntry[]>(
    WISHES_STORAGE_KEY,
    DEFAULT_WISHES,
  );
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState("");
  const [customPhotos, setCustomPhotos] = useState<Record<string, string>>({});
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const handleAddWish = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const newWish: WishEntry = {
      id: `${Date.now()}`,
      sender: sender.trim() || "Well-Wisher",
      message: message.trim(),
      liked: true,
    };
    setWishes([newWish, ...wishes]);
    setSender("");
    setMessage("");
    fireGentleSparkles();
  };

  const handleToggleLike = (id: string) => {
    setWishes(
      wishes.map((w) => (w.id === id ? { ...w, liked: !w.liked } : w)),
    );
  };

  const handlePhotoUpload = (
    id: string,
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setCustomPhotos((prev) => ({ ...prev, [id]: objectUrl }));
  };

  const activePolaroid =
    lightboxIdx !== null ? POLAROIDS[lightboxIdx] : null;
  const activeSrc =
    activePolaroid !== null
      ? (customPhotos[activePolaroid.id] ?? activePolaroid.defaultSrc)
      : "";

  return (
    <Box
      component="section"
      id="memories"
      sx={{ position: "relative", zIndex: 1, py: 6, px: 2 }}
    >
      <Container maxWidth="lg" disableGutters>
        <Stack
          spacing={1.5}
          sx={{ mb: 4, alignItems: "center", textAlign: "center" }}
        >
          <Chip
            icon={<AutoAwesomeIcon sx={{ color: "#B52B65 !important" }} />}
            label="SWEET 17 POLAROIDS"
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
            Lakshi&apos;s Memory Wall
          </Typography>
          <Typography
            variant="body1"
            sx={{ maxWidth: 560, color: "text.secondary" }}
          >
            Favorite moments captured forever — tap any Polaroid to view it
            full-size or add even more photos!
          </Typography>
        </Stack>

        <Grid container spacing={3} sx={{ mb: 8, justifyContent: "center" }}>
          {POLAROIDS.map((polaroid, idx) => {
            const imgSrc = customPhotos[polaroid.id] ?? polaroid.defaultSrc;
            return (
              <Grid key={polaroid.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <Card
                  elevation={0}
                  sx={{
                    p: 1.75,
                    pb: 2.5,
                    borderRadius: "20px",
                    bgcolor: "#FFFFFF",
                    border: "1px solid #F7C7DA",
                    boxShadow: "0 18px 36px -20px rgba(216, 59, 120, 0.28)",
                    transform: { md: `rotate(${polaroid.rotate})` },
                    transition: "transform 220ms ease",
                    "&:hover": { transform: "rotate(0deg) translateY(-4px)" },
                  }}
                >
                  <Box
                    onClick={() => setLightboxIdx(idx)}
                    sx={{
                      position: "relative",
                      height: 280,
                      borderRadius: "14px",
                      overflow: "hidden",
                      border: "1px solid #FCE0EC",
                      cursor: "pointer",
                      bgcolor: "#FFF4F8",
                    }}
                  >
                    <Box
                      component="img"
                      src={imgSrc}
                      alt={polaroid.title}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: polaroid.objectPosition ?? "center top",
                        transition: "transform 260ms ease",
                        "&:hover": { transform: "scale(1.04)" },
                      }}
                    />

                    <IconButton
                      aria-label={`Zoom ${polaroid.title}`}
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        bgcolor: "rgba(255,255,255,0.88)",
                        color: "#A7225A",
                        "&:hover": { bgcolor: "#FFF0F6" },
                      }}
                    >
                      <ZoomInIcon fontSize="small" />
                    </IconButton>

                    <Button
                      component="label"
                      size="small"
                      onClick={(e) => e.stopPropagation()}
                      startIcon={<AddPhotoAlternateIcon sx={{ fontSize: 14 }} />}
                      sx={{
                        position: "absolute",
                        bottom: 8,
                        right: 8,
                        bgcolor: "rgba(255,255,255,0.92)",
                        color: "#A7225A",
                        fontSize: "0.68rem",
                        py: 0.35,
                        px: 1.1,
                        border: "1px solid #F7BDD4",
                        "&:hover": { bgcolor: "#FFF0F6" },
                      }}
                    >
                      Swap
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => handlePhotoUpload(polaroid.id, e)}
                      />
                    </Button>
                  </Box>

                  <Box sx={{ pt: 1.75, textAlign: "center" }}>
                    <Typography
                      sx={{
                        fontFamily: "var(--font-script), cursive",
                        fontSize: "1.45rem",
                        color: "#9F1F56",
                        lineHeight: 1.15,
                      }}
                    >
                      {polaroid.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {polaroid.caption}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        <Paper
          elevation={0}
          sx={{
            borderRadius: { xs: "28px", sm: "36px" },
            p: { xs: 3, sm: 5 },
            bgcolor: "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(244, 165, 198, 0.5)",
            boxShadow: "0 20px 50px -22px rgba(216, 59, 120, 0.22)",
          }}
        >
          <Grid container spacing={4} sx={{ alignItems: "flex-start" }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Chip
                icon={
                  <VolunteerActivismIcon sx={{ color: "#B52B65 !important" }} />
                }
                label="SWEET 17 WISH JAR"
                size="small"
                sx={{
                  mb: 1.5,
                  bgcolor: "#FFE4EE",
                  color: "#B52B65",
                  letterSpacing: "0.14em",
                }}
              />
              <Typography
                variant="h3"
                sx={{ fontSize: { xs: "1.85rem", sm: "2.35rem" }, mb: 1 }}
              >
                Drop a Birthday Wish
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Add your love, blessings, or inside jokes into Lipika&apos;s
                17th birthday wish jar!
              </Typography>

              <Box component="form" onSubmit={handleAddWish}>
                <Stack spacing={2}>
                  <TextField
                    label="Your Name"
                    placeholder="e.g. Didi, Bhai, Bestie..."
                    size="small"
                    fullWidth
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                  />
                  <TextField
                    label="Birthday Wish for Lakshi"
                    placeholder="Write something sweet for her 17th..."
                    multiline
                    minRows={3}
                    fullWidth
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    endIcon={<SendIcon />}
                    fullWidth
                  >
                    Drop Into Wish Jar
                  </Button>
                </Stack>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={2}>
                {wishes.map((wish) => (
                  <Card
                    key={wish.id}
                    elevation={0}
                    sx={{
                      borderRadius: "20px",
                      bgcolor: "#FFF9FC",
                      border: "1px solid #F8CBE0",
                    }}
                  >
                    <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
                      <Stack
                        direction="row"
                        spacing={1.5}
                        sx={{
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                        }}
                      >
                        <Box>
                          <Typography
                            variant="subtitle2"
                            color="primary.dark"
                            sx={{ fontWeight: 700 }}
                          >
                            From {wish.sender} 💌
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              mt: 0.75,
                              color: "text.primary",
                              lineHeight: 1.6,
                            }}
                          >
                            {wish.message}
                          </Typography>
                        </Box>
                        <IconButton
                          aria-label="Like birthday wish"
                          onClick={() => handleToggleLike(wish.id)}
                          size="small"
                          sx={{
                            color: wish.liked ? "#E75480" : "#E6B3C8",
                            bgcolor: "#FFF0F6",
                          }}
                        >
                          <FavoriteIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      </Container>

      {/* Lightbox Dialog */}
      <Dialog
        open={activePolaroid !== null}
        onClose={() => setLightboxIdx(null)}
        fullWidth
        maxWidth="md"
        slotProps={{
          paper: {
            sx: {
              m: { xs: 1.5, sm: 4 },
              borderRadius: { xs: "22px", sm: "28px" },
              bgcolor: "#FFF7FA",
              border: "2px solid #F8BDD5",
              overflow: "hidden",
            },
          },
        }}
      >
        {activePolaroid && (
          <DialogContent sx={{ p: { xs: 1.5, sm: 2.5 }, position: "relative" }}>
            <IconButton
              aria-label="Close photo preview"
              onClick={() => setLightboxIdx(null)}
              sx={{
                position: "absolute",
                top: 14,
                right: 14,
                zIndex: 2,
                bgcolor: "rgba(255,255,255,0.9)",
                color: "#9F1F56",
              }}
            >
              <CloseIcon />
            </IconButton>

            <Box
              sx={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "#FFF0F6",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              <IconButton
                aria-label="Previous photo"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null
                      ? 0
                      : (prev - 1 + POLAROIDS.length) % POLAROIDS.length,
                  )
                }
                sx={{
                  position: "absolute",
                  left: 10,
                  bgcolor: "rgba(255,255,255,0.88)",
                  color: "#A7225A",
                }}
              >
                <ArrowBackIosNewIcon fontSize="small" />
              </IconButton>

              <Box
                component="img"
                src={activeSrc}
                alt={activePolaroid.title}
                sx={{
                  maxHeight: "70vh",
                  width: "auto",
                  maxWidth: "100%",
                  objectFit: "contain",
                  display: "block",
                }}
              />

              <IconButton
                aria-label="Next photo"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null ? 0 : (prev + 1) % POLAROIDS.length,
                  )
                }
                sx={{
                  position: "absolute",
                  right: 10,
                  bgcolor: "rgba(255,255,255,0.88)",
                  color: "#A7225A",
                }}
              >
                <ArrowForwardIosIcon fontSize="small" />
              </IconButton>
            </Box>

            <Box sx={{ pt: 2, textAlign: "center" }}>
              <Typography
                sx={{
                  fontFamily: "var(--font-script), cursive",
                  fontSize: "2rem",
                  color: "#C2185B",
                  lineHeight: 1.1,
                }}
              >
                {activePolaroid.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {activePolaroid.caption}
              </Typography>
            </Box>
          </DialogContent>
        )}
      </Dialog>
    </Box>
  );
}
