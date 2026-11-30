"use client";

import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import CelebrationIcon from "@mui/icons-material/Celebration";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";
import { birthdayMusicBox, playCutePopSound } from "../lib/birthdayAudio";
import { fireSweet17Confetti } from "../lib/confetti";
import { BalloonPopGame } from "./BalloonPopGame";
import { BirthdayCake } from "./BirthdayCake";
import { BirthdayFortune } from "./BirthdayFortune";
import { BirthdayLetter } from "./BirthdayLetter";
import { ChildhoodMemories } from "./ChildhoodMemories";
import { FloatingPetals } from "./FloatingPetals";
import { GiftEntrance } from "./GiftEntrance";
import { HeroSection } from "./HeroSection";
import { MemoriesAndWishes } from "./MemoriesAndWishes";
import { Navbar } from "./Navbar";
import { OurMemoriesTimeline } from "./OurMemoriesTimeline";
import { ReasonsGrid } from "./ReasonsGrid";
import { SiblingVouchers } from "./SiblingVouchers";
import { SparkleCursor } from "./SparkleCursor";
import { Sweet17Stats } from "./Sweet17Stats";

export function BirthdayPageClient() {
  const [showEntrance, setShowEntrance] = useState(true);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  useEffect(() => {
    return () => {
      birthdayMusicBox.stop();
    };
  }, []);

  const handleUnwrapGift = () => {
    setShowEntrance(false);
    playCutePopSound();
    fireSweet17Confetti();
    setIsPlayingMusic(true);
    birthdayMusicBox.start(() => {
      setIsPlayingMusic(false);
    });
  };

  const handleToggleMusic = () => {
    if (isPlayingMusic) {
      birthdayMusicBox.stop();
      setIsPlayingMusic(false);
    } else {
      setIsPlayingMusic(true);
      birthdayMusicBox.start(() => {
        setIsPlayingMusic(false);
      });
    }
  };

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        overflowX: "hidden",
        background:
          "radial-gradient(circle at 12% 10%, rgba(255, 206, 226, 0.55), transparent 42%), radial-gradient(circle at 88% 18%, rgba(255, 224, 236, 0.65), transparent 45%), radial-gradient(circle at 50% 85%, rgba(252, 214, 230, 0.45), transparent 50%), #FFF7FA",
        color: "#4A153B",
      }}
    >
      <SparkleCursor />
      <GiftEntrance open={showEntrance} onUnwrap={handleUnwrapGift} />
      <FloatingPetals />

      <Navbar
        isPlayingMusic={isPlayingMusic}
        onToggleMusic={handleToggleMusic}
      />

      <Box component="main" sx={{ pb: 6 }}>
        <HeroSection
          isPlayingMusic={isPlayingMusic}
          onToggleMusic={handleToggleMusic}
        />
        <Sweet17Stats />
        <BirthdayCake />
        <BalloonPopGame />
        <OurMemoriesTimeline />
        <BirthdayLetter />
        <ChildhoodMemories />
        <ReasonsGrid />
        <SiblingVouchers />
        <MemoriesAndWishes />
        <BirthdayFortune />
      </Box>

      <Box
        component="footer"
        sx={{
          position: "relative",
          zIndex: 1,
          borderTop: "1px solid rgba(244, 165, 198, 0.45)",
          bgcolor: "rgba(255, 240, 246, 0.72)",
          py: 5,
          px: 2,
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Stack spacing={1.5} sx={{ alignItems: "center" }}>
            <Typography
              sx={{
                fontFamily: "var(--font-script), cursive",
                fontSize: { xs: "2rem", sm: "2.5rem" },
                color: "#C2185B",
              }}
            >
              Happy 17th Birthday, Lipika Chauhan! 🎀
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Made with endless big-sister love for our sweetest Lakshi{" "}
              <FavoriteIcon
                sx={{
                  fontSize: 15,
                  color: "#E75480",
                  verticalAlign: "middle",
                }}
              />
            </Typography>
            <Stack
              direction="row"
              useFlexGap
              sx={{ mt: 1, flexWrap: "wrap", justifyContent: "center", gap: 1.5 }}
            >
              <Button
                variant="outlined"
                color="primary"
                size="small"
                startIcon={<CelebrationIcon />}
                onClick={fireSweet17Confetti}
              >
                One More Confetti Shower
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                size="small"
                startIcon={<CardGiftcardIcon />}
                onClick={() => setShowEntrance(true)}
                sx={{ color: "#9F1F56", borderColor: "#F5BFD6" }}
              >
                Replay Gift Unwrap
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
