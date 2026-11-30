"use client";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import EditIcon from "@mui/icons-material/Edit";
import FavoriteIcon from "@mui/icons-material/Favorite";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import SaveIcon from "@mui/icons-material/Save";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { fireGentleSparkles } from "../lib/confetti";
import { useLocalStorageState } from "../lib/useLocalStorageState";

const STORAGE_KEY = "lipika-sweet17-letter-v2";

interface SavedLetter {
  body: string;
  signature: string;
}

const DEFAULT_SAVED_LETTER: SavedLetter = {
  body: `Meri Pyaari Lakshi (Lipika),

Happy 17th Birthday meri jaan! Aaj tujhe 17 saal ki hote dekh kar sach me lagta hai waqt kitni jaldi nikal gaya — par hamari saari bachpan ki yaadein aaj bhi bilkul fresh hain.

Tu mere liye bahut zyada important hai, Lakshi. Hum dono ka roz saath me school jaana, aur bachpan me tera ek chhoti si teacher ban kar mujhse SST ke answers sunna aur mere exams me meri help karna — main kabhi nahi bhool sakti.

Aur woh roz raat ko sone se pehle hamara game — "Tum mere ghar nahi aaogi, tum mere ghar nahi aaogi!" — ya phir mera apna Kurkure pehle kha lena aur tera phir bhi apna Kurkure mujhe de dena... sach me tere jaisi pyaari behen kisi ke paas nahi hogi!

Aur haan, woh "Lauta Khudak" wala din kaise bhool sakte hain jab Mummy room ke andar so rahi thi aur hum dono bahar laute ke saath khel rahe the — phir Mummy aayi, tujhe pit kar andar le gayi aur main bhag gayi! 😂

Chahe hum kitne bhi bade ho jaayein, tu hamesha meri sabse special, sabse pyaari chhoti behen aur meri life ka sabse important hissa rahegi. May your 17th year bring you endless smiles, success, and every happiness in the world!`,
  signature: "With endless love, Teri Didi 💗",
};

export function BirthdayLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [savedLetter, setSavedLetter] = useLocalStorageState<SavedLetter>(
    STORAGE_KEY,
    DEFAULT_SAVED_LETTER,
  );
  const [draftBody, setDraftBody] = useState(DEFAULT_SAVED_LETTER.body);
  const [draftSignature, setDraftSignature] = useState(
    DEFAULT_SAVED_LETTER.signature,
  );

  const handleOpenEnvelope = () => {
    if (!isOpen) {
      setIsOpen(true);
      fireGentleSparkles();
    }
  };

  const handleOpenEdit = () => {
    setDraftBody(savedLetter.body);
    setDraftSignature(savedLetter.signature);
    setDialogOpen(true);
  };

  const handleSaveEdit = () => {
    setSavedLetter({
      body: draftBody.trim() || DEFAULT_SAVED_LETTER.body,
      signature: draftSignature.trim() || DEFAULT_SAVED_LETTER.signature,
    });
    setDialogOpen(false);
  };

  return (
    <Box
      component="section"
      id="letter"
      sx={{ position: "relative", zIndex: 1, py: 6, px: 2 }}
    >
      <Container maxWidth="md" disableGutters>
        <Stack
          spacing={1.5}
          sx={{ mb: 4, alignItems: "center", textAlign: "center" }}
        >
          <Chip
            icon={<FavoriteIcon sx={{ color: "#E75480 !important" }} />}
            label="A LITTLE NOTE FOR YOU"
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
            Sealed With Love For Lakshi
          </Typography>
        </Stack>

        {!isOpen ? (
          <Card
            elevation={0}
            sx={{
              mx: "auto",
              maxWidth: 560,
              borderRadius: "32px",
              border: "2px solid #F8BED5",
              background:
                "linear-gradient(135deg, #FFE6F0 0%, #FFF6FA 55%, #FFD9E8 100%)",
              boxShadow: "0 24px 50px -18px rgba(216, 59, 120, 0.3)",
              transition: "transform 250ms ease",
              "&:hover": { transform: "translateY(-4px)" },
            }}
          >
            <CardActionArea
              onClick={handleOpenEnvelope}
              sx={{ p: { xs: 4, sm: 6 }, textAlign: "center" }}
            >
              <Box
                sx={{
                  mx: "auto",
                  mb: 3,
                  width: 68,
                  height: 68,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #F06292 0%, #C2185B 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  boxShadow: "0 12px 24px -8px rgba(194, 24, 91, 0.55)",
                }}
              >
                <MarkEmailReadIcon sx={{ fontSize: 32 }} />
              </Box>

              <Typography
                variant="overline"
                sx={{
                  letterSpacing: "0.22em",
                  fontWeight: 700,
                  color: "#B52B65",
                }}
              >
                PRIVATE BIRTHDAY DELIVERY
              </Typography>

              <Typography
                sx={{
                  mt: 0.75,
                  fontFamily: "var(--font-script), cursive",
                  fontSize: { xs: "2.35rem", sm: "3rem" },
                  color: "#8E1D56",
                }}
              >
                To: Lipika Chauhan
              </Typography>

              <Typography variant="body2" sx={{ mt: 1, color: "text.secondary" }}>
                Tap the wax seal to open your 17th birthday letter 💌
              </Typography>

              <Chip
                icon={<AutoAwesomeIcon sx={{ color: "#C2185B !important" }} />}
                label="Click to Open Envelope"
                sx={{
                  mt: 3,
                  bgcolor: "rgba(255,255,255,0.9)",
                  color: "#C2185B",
                  border: "1px solid #F7BDD4",
                }}
              />
            </CardActionArea>
          </Card>
        ) : (
          <Paper
            elevation={0}
            sx={{
              borderRadius: { xs: "28px", sm: "36px" },
              border: "1px solid #F8BDD5",
              bgcolor: "rgba(255, 253, 254, 0.92)",
              backdropFilter: "blur(14px)",
              p: { xs: 3, sm: 6 },
              boxShadow: "0 20px 50px -22px rgba(216, 59, 120, 0.25)",
            }}
          >
            <Stack
              direction="row"
              useFlexGap
              sx={{
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Box>
                <Typography
                  variant="overline"
                  sx={{
                    letterSpacing: "0.2em",
                    fontWeight: 700,
                    color: "#C04979",
                  }}
                >
                  SWEET 17 KEEPSAKE LETTER
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "var(--font-script), cursive",
                    fontSize: "2.2rem",
                    color: "#A7225A",
                    lineHeight: 1.1,
                  }}
                >
                  Dear Lakshi,
                </Typography>
              </Box>

              <Button
                variant="outlined"
                color="primary"
                size="small"
                startIcon={<EditIcon />}
                onClick={handleOpenEdit}
              >
                Personalize Note
              </Button>
            </Stack>

            <Divider sx={{ my: 3, borderColor: "#FAD5E5" }} />

            <Typography
              sx={{
                whiteSpace: "pre-line",
                fontFamily: "var(--font-serif), serif",
                fontSize: { xs: "1.15rem", sm: "1.3rem" },
                lineHeight: 1.8,
                color: "#4E1B3E",
              }}
            >
              {savedLetter.body}
            </Typography>

            <Divider sx={{ my: 3.5, borderColor: "#FAD5E5" }} />

            <Stack
              direction="row"
              useFlexGap
              sx={{
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "var(--font-script), cursive",
                  fontSize: { xs: "1.65rem", sm: "2rem" },
                  color: "#C2185B",
                }}
              >
                {savedLetter.signature}
              </Typography>
              <Chip
                label="🎀 Forever Team Lakshi"
                sx={{ bgcolor: "#FFEAF2", color: "#B52B65" }}
              />
            </Stack>
          </Paper>
        )}
      </Container>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        fullWidth
        maxWidth="sm"
        slotProps={{
          paper: {
            sx: {
              borderRadius: "28px",
              bgcolor: "#FFF7FA",
              border: "1px solid #F8BDD5",
              p: 1,
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            fontFamily: "var(--font-serif), serif",
            fontSize: "1.65rem",
            fontWeight: 700,
            color: "text.primary",
          }}
        >
          Personalize Lakshi&apos;s Birthday Letter
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <TextField
              label="Birthday Message"
              multiline
              minRows={7}
              fullWidth
              value={draftBody}
              onChange={(e) => setDraftBody(e.target.value)}
            />
            <TextField
              label="Your Sign-Off"
              fullWidth
              value={draftSignature}
              onChange={(e) => setDraftSignature(e.target.value)}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button
            onClick={() => setDialogOpen(false)}
            sx={{ color: "text.secondary" }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="primary"
            startIcon={<SaveIcon />}
            onClick={handleSaveEdit}
          >
            Save Letter
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
