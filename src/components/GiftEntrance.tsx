"use client";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Fade from "@mui/material/Fade";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { PinkRibbonBow } from "./PinkRibbonBow";

interface GiftEntranceProps {
  open: boolean;
  onUnwrap: () => void;
}

export function GiftEntrance({ open, onUnwrap }: GiftEntranceProps) {
  return (
    <Fade in={open} unmountOnExit timeout={550}>
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          zIndex: 1400,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
          background:
            "radial-gradient(circle at 20% 20%, #FFD6E8 0%, #FFF2F7 45%, #FFE3EE 100%)",
        }}
      >
        {/* Decorative Silk Ribbon Cross Lines */}
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            insetBlock: 0,
            width: 34,
            bgcolor: "rgba(244, 143, 177, 0.24)",
            pointerEvents: "none",
          }}
        />
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            insetInline: 0,
            height: 34,
            bgcolor: "rgba(244, 143, 177, 0.24)",
            pointerEvents: "none",
          }}
        />

        <Paper
          elevation={0}
          sx={{
            position: "relative",
            maxWidth: 480,
            width: "100%",
            borderRadius: "36px",
            border: "2px solid #FFFFFF",
            bgcolor: "rgba(255, 255, 255, 0.88)",
            backdropFilter: "blur(18px)",
            p: { xs: 4, sm: 5.5 },
            textAlign: "center",
            boxShadow: "0 30px 70px -20px rgba(216, 59, 120, 0.35)",
          }}
        >
          <Box sx={{ mt: -8, mb: 1.5, display: "flex", justifyContent: "center" }}>
            <PinkRibbonBow className="h-14 w-24 drop-shadow-md" />
          </Box>

          <Stack spacing={2} sx={{ alignItems: "center" }}>
            <Chip
              icon={<AutoAwesomeIcon sx={{ color: "#E59D5C !important" }} />}
              label="SPECIAL BIRTHDAY SURPRISE"
              size="small"
              sx={{
                bgcolor: "#FFE4EE",
                color: "#B52B65",
                letterSpacing: "0.14em",
              }}
            />

            <Typography
              sx={{
                fontFamily: "var(--font-script), cursive",
                fontSize: { xs: "2.2rem", sm: "2.8rem" },
                color: "#C2185B",
                lineHeight: 1.1,
              }}
            >
              For Lipika Chauhan
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: "1.65rem", sm: "2rem" },
                color: "text.primary",
              }}
            >
              Happy 17th Birthday, Lakshi! 🎀
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "text.secondary", maxWidth: 360, lineHeight: 1.7 }}
            >
              A pastel pink surprise world made just for your 17th birthday is
              waiting inside. Ready to unwrap it?
            </Typography>

            <Button
              variant="contained"
              color="primary"
              size="large"
              startIcon={<CardGiftcardIcon />}
              onClick={onUnwrap}
              sx={{
                mt: 1,
                px: 4,
                py: 1.5,
                fontSize: "0.98rem",
                boxShadow: "0 14px 32px -10px rgba(216, 59, 120, 0.55)",
                "&:hover": { transform: "scale(1.04)" },
              }}
            >
              Untie Ribbon &amp; Open Gift
            </Button>

            <Stack
              direction="row"
              spacing={0.75}
              sx={{ pt: 0.5, alignItems: "center", color: "#9C5A7A" }}
            >
              <FavoriteIcon sx={{ fontSize: 14, color: "#E75480" }} />
              <Typography variant="caption" sx={{ fontWeight: 600 }}>
                Starts celebration confetti &amp; birthday chime
              </Typography>
            </Stack>
          </Stack>
        </Paper>
      </Box>
    </Fade>
  );
}
