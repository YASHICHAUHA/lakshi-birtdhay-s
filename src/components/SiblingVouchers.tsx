"use client";

import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { playCutePopSound } from "../lib/birthdayAudio";
import { fireSweet17Confetti } from "../lib/confetti";
import { useLocalStorageState } from "../lib/useLocalStorageState";

interface VoucherItem {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  code: string;
}

const VOUCHERS: VoucherItem[] = [
  {
    id: "v1",
    emoji: "🧡",
    title: "2 Packs of Kurkure (Meri Baari!)",
    subtitle: "Bachpan me tu mujhe deti thi — ab tere liye extra Kurkure + treat on Didi!",
    code: "KURKURE-QUEEN-17",
  },
  {
    id: "v2",
    emoji: "👑",
    title: "“Tum Mere Ghar Aaogi” VIP Pass",
    subtitle: "No arguments! Instant win on any sister debate for one full week.",
    code: "LAKSHI-VIP-2026",
  },
  {
    id: "v3",
    emoji: "🍦",
    title: "Momos & Ice Cream Date",
    subtitle: "Your favorite flavors, full bill paid by your proud big sister!",
    code: "SWEET-17-SCOOP",
  },
  {
    id: "v4",
    emoji: "🫖",
    title: "Lauta Khudak Immunity Pass",
    subtitle: "Next time koi bhi shararat hogi toh Didi tera full side legi! 😂",
    code: "LAUTA-KHUDAK-17",
  },
];

const CLAIMED_STORAGE_KEY = "lipika-sweet17-vouchers-v1";

export function SiblingVouchers() {
  const [claimed, setClaimed] = useLocalStorageState<string[]>(
    CLAIMED_STORAGE_KEY,
    [],
  );

  const handleClaim = (id: string) => {
    if (claimed.includes(id)) return;
    playCutePopSound();
    setClaimed([...claimed, id]);
    fireSweet17Confetti();
  };

  return (
    <Box
      component="section"
      id="vouchers"
      sx={{ position: "relative", zIndex: 1, py: 6, px: 2 }}
    >
      <Container maxWidth="lg" disableGutters>
        <Stack
          spacing={1.5}
          sx={{ mb: 4, alignItems: "center", textAlign: "center" }}
        >
          <Chip
            icon={<ConfirmationNumberIcon sx={{ color: "#B52B65 !important" }} />}
            label="OFFICIAL BIRTHDAY COUPONS"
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
            Lakshi&apos;s Sweet 17 Gift Vouchers
          </Typography>
          <Typography
            variant="body1"
            sx={{ maxWidth: 560, color: "text.secondary" }}
          >
            Special big-sister passes made exclusively for Lipika Chauhan. Tap to
            claim &amp; screenshot to redeem!
          </Typography>
        </Stack>

        <Grid container spacing={2.5}>
          {VOUCHERS.map((voucher) => {
            const isClaimed = claimed.includes(voucher.id);
            return (
              <Grid key={voucher.id} size={{ xs: 12, sm: 6 }}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    borderRadius: "26px",
                    border: isClaimed
                      ? "2px solid #E75480"
                      : "2px dashed #F49BC0",
                    background: isClaimed
                      ? "linear-gradient(135deg, #FFF0F6 0%, #FFE2EE 100%)"
                      : "rgba(255, 255, 255, 0.88)",
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Stack
                      direction="row"
                      spacing={2}
                      sx={{ alignItems: "flex-start", justifyContent: "space-between" }}
                    >
                      <Stack direction="row" spacing={1.75} sx={{ alignItems: "center" }}>
                        <Box
                          sx={{
                            width: 52,
                            height: 52,
                            borderRadius: "16px",
                            bgcolor: "#FFE6F0",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "1.65rem",
                            flexShrink: 0,
                          }}
                        >
                          {voucher.emoji}
                        </Box>
                        <Box>
                          <Typography
                            variant="h6"
                            sx={{
                              fontFamily: "var(--font-serif), serif",
                              fontWeight: 700,
                              color: "text.primary",
                              lineHeight: 1.2,
                            }}
                          >
                            {voucher.title}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 0.5 }}
                          >
                            {voucher.subtitle}
                          </Typography>
                        </Box>
                      </Stack>
                    </Stack>

                    <Stack
                      direction="row"
                      useFlexGap
                      sx={{
                        mt: 2.5,
                        pt: 2,
                        borderTop: "1px dashed #F5C3D7",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 1.5,
                      }}
                    >
                      <Chip
                        label={voucher.code}
                        size="small"
                        sx={{
                          bgcolor: "#FFF7FA",
                          color: "#9F1F56",
                          border: "1px solid #F7C7DA",
                          fontFamily: "monospace",
                        }}
                      />

                      {isClaimed ? (
                        <Chip
                          icon={<CheckCircleIcon sx={{ color: "#FFFFFF !important" }} />}
                          label="CLAIMED FOR LAKSHI ✨"
                          sx={{
                            bgcolor: "#E75480",
                            color: "#FFFFFF",
                          }}
                        />
                      ) : (
                        <Button
                          variant="contained"
                          color="primary"
                          size="small"
                          startIcon={<CardGiftcardIcon />}
                          onClick={() => handleClaim(voucher.id)}
                          sx={{ width: { xs: "100%", sm: "auto" } }}
                        >
                          Claim Voucher
                        </Button>
                      )}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
