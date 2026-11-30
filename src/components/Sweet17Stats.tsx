"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

const STATS = [
  { value: "17", label: "Years of Sunshine", emoji: "🎂" },
  { value: "204", label: "Months of Magic", emoji: "🌸" },
  { value: "6,209", label: "Days of Smiles", emoji: "✨" },
  { value: "∞", label: "Big Sister Love", emoji: "💗" },
];

export function Sweet17Stats() {
  return (
    <Box
      component="section"
      aria-label="Sweet 17 milestone numbers"
      sx={{ position: "relative", zIndex: 1, pb: 4, px: 2 }}
    >
      <Container maxWidth="lg" disableGutters>
        <Grid container spacing={2}>
          {STATS.map((stat) => (
            <Grid key={stat.label} size={{ xs: 6, md: 3 }}>
              <Paper
                elevation={0}
                sx={{
                  borderRadius: "24px",
                  p: 2.5,
                  textAlign: "center",
                  bgcolor: "rgba(255, 255, 255, 0.78)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(244, 165, 198, 0.5)",
                  boxShadow: "0 14px 32px -20px rgba(216, 59, 120, 0.24)",
                }}
              >
                <Typography sx={{ fontSize: "1.5rem", lineHeight: 1 }}>
                  {stat.emoji}
                </Typography>
                <Typography
                  sx={{
                    mt: 0.5,
                    fontFamily: "var(--font-serif), serif",
                    fontSize: { xs: "2rem", sm: "2.4rem" },
                    fontWeight: 700,
                    color: "#D83B78",
                    lineHeight: 1.1,
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    display: "block",
                    mt: 0.5,
                    fontWeight: 600,
                    color: "text.secondary",
                  }}
                >
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
