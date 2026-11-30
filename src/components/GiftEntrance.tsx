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
          overflowY: "auto",
          px: 2,
          py: 5,
          background:
            "radial-gradient(circle at 20% 20%, #FFD6E8 0%, #FFF2F7 45%, #FFE3EE 100%)",
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position: "fixed",
            insetBlock: 0,
            width: { xs: 22, sm: 34 },
            bgcolor: "rgba(244, 143, 177, 0.24)",
            pointerEvents: "none",
          }}
        />
        <Box
          aria-hidden="true"
          sx={{
            position: "fixed",
            insetInline: 0,
            height: { xs: 22, sm: 34 },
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
            borderRadius: { xs: "28px", sm: "36px" },
            border: "2px solid #FFFFFF",
            bgcolor: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(18px)",
            px: { xs: 2.75, sm: 5.5 },
            py: { xs: 4, sm: 5.5 },
            mt: 2,
            textAlign: "center",
            boxShadow: "0 30px 70px -20px rgba(216, 59, 120, 0.35)",
          }}
        >
          <Box
            sx={{
              mt: { xs: -6.5, sm: -8 },
              mb: 1.5,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <PinkRibbonBow className="h-12 w-20 sm:h-14 sm:w-24 drop-shadow-md" />
          </Box>

          <Stack spacing={1.75} sx={{ alignItems: "center" }}>
            <Chip
              icon={<AutoAwesomeIcon sx={{ color: "#E59D5C !important" }} />}
              label="SPECIAL BIRTHDAY SURPRISE"
              size="small"
              sx={{
                bgcolor: "#FFE4EE",
                color: "#B52B65",
                letterSpacing: "0.12em",
                fontSize: { xs: "0.68rem", sm: "0.75rem" },
              }}
            />

            <Typography
              sx={{
                fontFamily: "var(--font-script), cursive",
                fontSize: { xs: "2rem", sm: "2.8rem" },
                color: "#C2185B",
                lineHeight: 1.1,
              }}
            >
              For Lipika Chauhan
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: "1.45rem", sm: "2rem" },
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
                width: { xs: "100%", sm: "auto" },
                px: { xs: 3, sm: 4 },
                py: 1.5,
                fontSize: { xs: "0.92rem", sm: "0.98rem" },
                boxShadow: "0 14px 32px -10px rgba(216, 59, 120, 0.55)",
                "&:hover": { transform: "scale(1.03)" },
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
