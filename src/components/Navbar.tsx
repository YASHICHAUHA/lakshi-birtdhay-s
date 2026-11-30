"use client";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CelebrationIcon from "@mui/icons-material/Celebration";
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
  { href: "#reasons", label: "17 Reasons" },
  { href: "#vouchers", label: "Coupons" },
  { href: "#memories", label: "Wishes" },
];

export function Navbar({ isPlayingMusic, onToggleMusic }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ position: "sticky", top: 14, zIndex: 1100, px: 2 }}>
      <Container maxWidth="lg" disableGutters>
        <AppBar
          position="static"
          elevation={0}
          sx={{
            borderRadius: "9999px",
            bgcolor: "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(244, 165, 198, 0.48)",
            boxShadow: "0 14px 36px -18px rgba(216, 59, 120, 0.28)",
            color: "text.primary",
          }}
        >
          <Toolbar
            sx={{
              minHeight: { xs: 56, sm: 62 },
              px: { xs: 1.5, sm: 2.5 },
              justifyContent: "space-between",
            }}
          >
            <Box
              component="a"
              href="#top"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.25,
                textDecoration: "none",
                color: "primary.dark",
              }}
            >
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  background: "linear-gradient(135deg, #FF9EC2 0%, #E75480 100%)",
                }}
              >
                <AutoAwesomeIcon sx={{ fontSize: 18, color: "#FFFFFF" }} />
              </Avatar>
              <Typography
                sx={{
                  fontFamily: "var(--font-script), cursive",
                  fontSize: "1.4rem",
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
              {NAV_LINKS.map((link) => (
                <Button
                  key={link.href}
                  component="a"
                  href={link.href}
                  size="small"
                  sx={{
                    color: "text.secondary",
                    px: 1.5,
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

            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Button
                variant="outlined"
                color="primary"
                size="small"
                onClick={onToggleMusic}
                startIcon={
                  isPlayingMusic ? <PauseCircleIcon /> : <MusicNoteIcon />
                }
                sx={{
                  px: { xs: 1.5, sm: 2 },
                  py: 0.7,
                  fontSize: "0.78rem",
                  bgcolor: "#FFF2F7",
                }}
              >
                <Box
                  component="span"
                  sx={{ display: { xs: "none", sm: "inline" } }}
                >
                  {isPlayingMusic ? "Pause Song" : "Happy Birthday"}
                </Box>
                <Box
                  component="span"
                  sx={{ display: { xs: "inline", sm: "none" } }}
                >
                  {isPlayingMusic ? "Pause" : "Song"}
                </Box>
              </Button>

              <Button
                variant="contained"
                color="primary"
                size="small"
                onClick={fireSweet17Confetti}
                startIcon={<CelebrationIcon />}
                sx={{
                  px: { xs: 1.5, sm: 2.25 },
                  py: 0.75,
                  fontSize: "0.78rem",
                }}
              >
                Celebrate
              </Button>

              <IconButton
                aria-label="Open navigation menu"
                onClick={() => setMobileOpen(true)}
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
              width: 260,
              bgcolor: "#FFF7FA",
              borderLeft: "1px solid #FAD2E2",
              p: 2,
            },
          },
        }}
      >
        <Typography
          sx={{
            fontFamily: "var(--font-script), cursive",
            fontSize: "1.8rem",
            color: "primary.dark",
            px: 1.5,
            py: 1,
          }}
        >
          Sweet 17 &bull; Lakshi
        </Typography>
        <List>
          {NAV_LINKS.map((link) => (
            <ListItemButton
              key={link.href}
              component="a"
              href={link.href}
              onClick={() => setMobileOpen(false)}
              sx={{
                borderRadius: 3,
                mb: 0.5,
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
