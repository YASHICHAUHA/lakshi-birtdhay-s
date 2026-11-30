"use client";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import FavoriteIcon from "@mui/icons-material/Favorite";
import HistoryEduIcon from "@mui/icons-material/HistoryEdu";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Collapse from "@mui/material/Collapse";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { playCutePopSound } from "../lib/birthdayAudio";
import { fireGentleSparkles } from "../lib/confetti";

interface MemoryStory {
  id: string;
  emoji: string;
  tag: string;
  title: string;
  preview: string;
  fullStory: string;
}

const STORIES: MemoryStory[] = [
  {
    id: "sst-school",
    emoji: "🎒",
    tag: "School Days",
    title: "Saath School & Meri SST Teacher",
    preview: "Hum dono saath school jaate the aur tu meri teacher banti thi...",
    fullStory:
      "Bachpan me hum dono saath me school jaate the, aur exams ke time tu bilkul ek strict & sweet teacher ban kar mujhse SST ke saare answers sunti thi aur meri help karti thi. Chhoti hokar bhi hamesha meri sabse badi helper rahi hai tu!",
  },
  {
    id: "kurkure",
    emoji: "🧡",
    tag: "Sweetest Sister",
    title: "Kurkure Sharing Rule",
    preview: "Main apna pehle kha leti thi, aur tu phir bhi mujhe deti thi...",
    fullStory:
      "Mujhe aaj bhi yaad hai — jab bhi Kurkure ya kuch bhi snacks aate the, main apna saara pehle hi khatam kar leti thi, aur phir tu bina nakhre kiye apna Kurkure bhi mujhe de deti thi. Itna bada aur pyaara dil sirf meri Lakshi ka ho sakta hai!",
  },
  {
    id: "ghar-game",
    emoji: "🌙",
    tag: "Nightly Ritual",
    title: "“Tum Mere Ghar Nahi Aaogi!”",
    preview: "Roz raat ko sone se pehle hamara favourite bedtime game...",
    fullStory:
      "Roz raat ko jab hum dono sone lete the toh hamara wahi cute game shuru ho jaata tha — 'Tum mere ghar nahi aaogi, tum mere ghar nahi aaogi!' Neend aane se pehle ki woh masti aaj bhi dil ko sukoon deti hai.",
  },
  {
    id: "lauta-khudak",
    emoji: "🫖",
    tag: "Legendary Chaos",
    title: "Game Ka Naam: “Lauta Khudak” 😂",
    preview: "Mummy andar so rahi thi aur hum bahar laute se khel rahe the...",
    fullStory:
      "Ek baar Mummy room ke andar so rahi thi aur hum dono bahar sote-sote Laute ke saath khel rahe the — jiska naam humne 'Lauta Khudak' rakha tha! Phir achanak Mummy bahar aayi, tujhe pit kar andar le gayi... aur main bhag gayi! 😂 Kasam se best childhood memory hai yeh!",
  },
];

export function OurMemoriesTimeline() {
  const [expandedIds, setExpandedIds] = useState<string[]>([
    "sst-school",
    "kurkure",
    "ghar-game",
    "lauta-khudak",
  ]);

  const handleToggle = (id: string) => {
    playCutePopSound();
    fireGentleSparkles();
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <Box
      component="section"
      id="stories"
      sx={{ position: "relative", zIndex: 1, py: 6, px: 2 }}
    >
      <Container maxWidth="lg" disableGutters>
        <Stack
          spacing={1.5}
          sx={{ mb: 4, alignItems: "center", textAlign: "center" }}
        >
          <Chip
            icon={<HistoryEduIcon sx={{ color: "#B52B65 !important" }} />}
            label="HAMARI BACHPAN KI BAATEIN"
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
            Sirf Teri Aur Meri Yaadein 💗
          </Typography>
          <Typography
            variant="body1"
            sx={{ maxWidth: 600, color: "text.secondary" }}
          >
            School ke raaste se le kar raat ke games aur Lauta Khudak tak —
            yeh saari baatein hamesha hamare dil ke sabse kareeb rahengi.
          </Typography>
        </Stack>

        <Grid container spacing={2.5}>
          {STORIES.map((story) => {
            const isExpanded = expandedIds.includes(story.id);
            return (
              <Grid key={story.id} size={{ xs: 12, md: 6 }}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    borderRadius: "28px",
                    border: "1.5px solid #F6B9D3",
                    background:
                      "linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(255,240,246,0.88) 100%)",
                    transition: "transform 200ms ease",
                    "&:hover": { transform: "translateY(-3px)" },
                  }}
                >
                  <CardActionArea
                    onClick={() => handleToggle(story.id)}
                    sx={{ height: "100%", alignItems: "flex-start", display: "flex" }}
                  >
                    <CardContent sx={{ width: "100%", p: { xs: 3, sm: 3.5 } }}>
                      <Stack
                        direction="row"
                        sx={{
                          mb: 1.5,
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Chip
                          label={`${story.emoji} ${story.tag}`}
                          size="small"
                          sx={{
                            bgcolor: "#FFE4EE",
                            color: "#9F1F56",
                            fontWeight: 700,
                          }}
                        />
                        <AutoAwesomeIcon
                          sx={{ fontSize: 18, color: "#E75480" }}
                        />
                      </Stack>

                      <Typography
                        variant="h5"
                        sx={{
                          fontFamily: "var(--font-serif), serif",
                          fontWeight: 700,
                          color: "text.primary",
                        }}
                      >
                        {story.title}
                      </Typography>

                      <Collapse in={isExpanded}>
                        <Typography
                          variant="body2"
                          sx={{
                            mt: 1.5,
                            color: "text.secondary",
                            lineHeight: 1.75,
                            fontSize: "0.95rem",
                          }}
                        >
                          {story.fullStory}
                        </Typography>
                      </Collapse>

                      {!isExpanded && (
                        <Typography
                          variant="body2"
                          sx={{ mt: 1, color: "text.secondary" }}
                        >
                          {story.preview}
                        </Typography>
                      )}
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {/* Heartfelt "You Mean Everything" Spotlight */}
        <Paper
          elevation={0}
          sx={{
            mt: 4,
            borderRadius: "30px",
            p: { xs: 3.5, sm: 5 },
            textAlign: "center",
            background:
              "linear-gradient(135deg, #FFE2EE 0%, #FFF6FA 50%, #FFD6E8 100%)",
            border: "1.5px solid #F49EC2",
            boxShadow: "0 18px 44px -20px rgba(216, 59, 120, 0.28)",
          }}
        >
          <FavoriteIcon sx={{ fontSize: 32, color: "#E75480", mb: 1 }} />
          <Typography
            sx={{
              fontFamily: "var(--font-script), cursive",
              fontSize: { xs: "2rem", sm: "2.7rem" },
              color: "#B52B65",
              lineHeight: 1.15,
            }}
          >
            Tu Mere Liye Kitni Important Hai, Lakshi...
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mt: 1.5,
              mx: "auto",
              maxWidth: 680,
              color: "#5E2349",
              lineHeight: 1.8,
              fontSize: { xs: "0.98rem", sm: "1.08rem" },
            }}
          >
            Shayad main roz bolti nahi hoon, par sach yeh hai ki{" "}
            <Box component="span" sx={{ fontWeight: 700, color: "#B52B65" }}>
              tu mere liye bahut zyada important hai
            </Box>
            . Mere bachpan ki har hansi, har exam ki tayyari, aur har raat ki
            masti tere bina adhoori hai. Chahe hum kitne bhi bade ho jaayein,
            tu hamesha meri jaan aur meri sabse pyaari chhoti behen rahegi! 💗
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
