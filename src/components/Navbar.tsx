"use client";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CelebrationIcon from "@mui/icons-material/Celebration";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import PauseCircleIcon from "@mui/icons-material/PauseCircle";
import AppBar from "@mui/material/AppBar";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { fireSweet17Confetti } from "../lib/confetti";

interface NavbarProps {
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
}

const NAV_LINKS = [
  { href: "#cake", label: "Cake" },
  { href: "#balloons", label: "Balloons" },
  { href: "#stories", label: "Our Stories" },
  { href: "#letter", label: "Letter" },
  { href: "#childhood-memories", label: "Scrapbook" },
  { href: "#reasons", label: "17 Reasons" },
  { href: "#vouchers", label: "Coupons" },
  { href: "#memories", label: "Photos & Wishes" },
  { href: "#fortune", label: "Vibe Check" },
];

export function Navbar({ isPlayingMusic, onToggleMusic }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ position: "sticky", top: { xs: 10, sm: 14 }, zIndex: 1100, px: { xs: 1.25, sm: 2 } }}>
      <Container maxWidth="lg" disableGutters>
        <AppBar
          position="static"
          elevation={0}
          sx={{
            borderRadius: "9999px",
            bgcolor: "rgba(255, 255, 255, 0.84)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(244, 165, 198, 0.48)",
            boxShadow: "0 14px 36px -18px rgba(216, 59, 120, 0.28)",
            color: "text.primary",
          }}
        >
          <Toolbar
            sx={{
              minHeight: { xs: 52, sm: 62 },
              px: { xs: 1.25, sm: 2.5 },
              justifyContent: "space-between",
              gap: 1,
            }}
          >
            <Box
              component="a"
              href="#top"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 0.9, sm: 1.25 },
                textDecoration: "none",
                color: "primary.dark",
                minWidth: 0,
              }}
            >
              <Avatar
                sx={{
                  width: { xs: 30, sm: 34 },
                  height: { xs: 30, sm: 34 },
                  background: "linear-gradient(135deg, #FF9EC2 0%, #E75480 100%)",
                }}
              >
                <AutoAwesomeIcon sx={{ fontSize: { xs: 16, sm: 18 }, color: "#FFFFFF" }} />
              </Avatar>
              <Typography
                noWrap
                sx={{
                  fontFamily: "var(--font-script), cursive",
                  fontSize: { xs: "1.2rem", sm: "1.4rem" },
                  fontWeight: 600,
                  lineHeight: 1,
                }}
              >
                Lakshi &bull; 17
              </Typography>
            </Box>

            <Stack
              direction="row"
              spacing={0.25}
              sx={{ display: { xs: "none", lg: "flex" } }}
            >
              {NAV_LINKS.slice(0, 6).map((link) => (
                <Button
                  key={link.href}
                  component="a"
                  href={link.href}
                  size="small"
                  sx={{
                    color: "text.secondary",
                    px: 1.25,
                    fontSize: "0.82rem",
                    "&:hover": {
                      color: "primary.main",
                      bgcolor: "#FFF0F6",
                      boxShadow: "none",
                    },
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Stack>

            <Stack direction="row" spacing={{ xs: 0.5, sm: 1 }} sx={{ alignItems: "center", flexShrink: 0 }}>
              {/* Compact IconButton on xs phones, full Button on sm+ */}
              <IconButton
                aria-label={isPlayingMusic ? "Pause birthday chime" : "Play birthday chime"}
                onClick={onToggleMusic}
                size="small"
                sx={{
                  display: { xs: "inline-flex", sm: "none" },
                  border: "1px solid #F3A8C7",
                  bgcolor: "#FFF2F7",
                  color: "primary.dark",
                }}
              >
                {isPlayingMusic ? <PauseCircleIcon fontSize="small" /> : <MusicNoteIcon fontSize="small" />}
              </IconButton>

              <Button
                variant="outlined"
                color="primary"
                size="small"
                onClick={onToggleMusic}
                startIcon={
                  isPlayingMusic ? <PauseCircleIcon /> : <MusicNoteIcon />
                }
                sx={{
                  display: { xs: "none", sm: "inline-flex" },
                  px: 2,
                  py: 0.7,
                  fontSize: "0.78rem",
                  bgcolor: "#FFF2F7",
                }}
              >
                {isPlayingMusic ? "Pause Chime" : "Play Chime"}
              </Button>

              <Button
                variant="contained"
                color="primary"
                size="small"
                onClick={fireSweet17Confetti}
                startIcon={<CelebrationIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />}
                sx={{
                  px: { xs: 1.35, sm: 2.25 },
                  py: { xs: 0.6, sm: 0.75 },
                  fontSize: { xs: "0.74rem", sm: "0.78rem" },
                }}
              >
                Celebrate
              </Button>

              <IconButton
                aria-label="Open navigation menu"
                onClick={() => setMobileOpen(true)}
                size="small"
                sx={{
                  display: { xs: "inline-flex", lg: "none" },
                  color: "primary.dark",
                }}
              >
                <MenuIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </AppBar>
      </Container>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: "min(280px, 82vw)",
              bgcolor: "#FFF7FA",
              borderLeft: "1px solid #FAD2E2",
              p: 2,
            },
          },
        }}
      >
        <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", px: 1, py: 0.5 }}>
          <Typography
            sx={{
              fontFamily: "var(--font-script), cursive",
              fontSize: "1.75rem",
              color: "primary.dark",
            }}
          >
            Sweet 17 &bull; Lakshi
          </Typography>
          <IconButton
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
            size="small"
            sx={{ color: "primary.dark" }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>
        <List sx={{ mt: 1 }}>
          {NAV_LINKS.map((link) => (
            <ListItemButton
              key={link.href}
              component="a"
              href={link.href}
              onClick={() => setMobileOpen(false)}
              sx={{
                borderRadius: 3,
                mb: 0.5,
                py: 1,
                "&:hover": { bgcolor: "#FFE6F0" },
              }}
            >
              <ListItemText
                primary={link.label}
                slotProps={{
                  primary: {
                    sx: {
                      fontWeight: 600,
                      color: "text.primary",
                    },
                  },
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </Box>
  );
}
