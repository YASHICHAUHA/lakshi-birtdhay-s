"use client";

import AirIcon from "@mui/icons-material/Air";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CakeIcon from "@mui/icons-material/Cake";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import ReplayIcon from "@mui/icons-material/Replay";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Collapse from "@mui/material/Collapse";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { playCutePopSound } from "../lib/birthdayAudio";
import { fireGentleSparkles, fireSweet17Confetti } from "../lib/confetti";

const CANDLE_POSITIONS = [
  { id: 0, x: 146.5, y: 47 },
  { id: 1, x: 171.5, y: 34 },
  { id: 2, x: 189.5, y: 34 },
  { id: 3, x: 213.5, y: 47 },
];

export function BirthdayCake() {
  const [litCandles, setLitCandles] = useState<boolean[]>([
    true,
    true,
    true,
    true,
  ]);
  const [sliceCut, setSliceCut] = useState(false);

  const anyLit = litCandles.some(Boolean);
  const allOut = !anyLit;

  const handleToggleOneCandle = (idx: number) => {
    if (!litCandles[idx]) return;
    playCutePopSound();
    const next = litCandles.map((val, i) => (i === idx ? false : val));
    setLitCandles(next);
    if (next.every((v) => !v)) {
      fireSweet17Confetti();
    } else {
      fireGentleSparkles();
    }
  };

  const handleBlowAllCandles = () => {
    if (!anyLit) return;
    playCutePopSound();
    setLitCandles([false, false, false, false]);
    fireSweet17Confetti();
  };

  const handleRelight = () => {
    setLitCandles([true, true, true, true]);
    setSliceCut(false);
  };

  const handleCutSlice = () => {
    setSliceCut(true);
    playCutePopSound();
    fireSweet17Confetti();
  };

  return (
    <Box
      component="section"
      id="cake"
      sx={{ position: "relative", zIndex: 1, py: 6, px: 2 }}
    >
      <Container maxWidth="lg" disableGutters>
        <Paper
          elevation={0}
          sx={{
            borderRadius: { xs: "28px", sm: "36px" },
            px: { xs: 3, sm: 6 },
            py: { xs: 5, sm: 7 },
            bgcolor: "rgba(255, 255, 255, 0.78)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(244, 165, 198, 0.48)",
            boxShadow: "0 20px 50px -22px rgba(216, 59, 120, 0.24)",
          }}
        >
          <Stack
            spacing={1.5}
            sx={{ alignItems: "center", textAlign: "center" }}
          >
            <Chip
              icon={<AutoAwesomeIcon sx={{ color: "#B52B65 !important" }} />}
              label="MAKE A WISH, LAKSHI"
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
              Your Sweet 17 Birthday Cake
            </Typography>

            <Typography
              variant="body1"
              sx={{ maxWidth: 580, color: "text.secondary" }}
            >
              Tap any flame directly to blow them out one by one (or blow them
              all at once), then cut the first slice for Lipika!
            </Typography>
          </Stack>

          <Box
            sx={{
              mx: "auto",
              mt: 4,
              maxWidth: 460,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: { xs: 290, sm: 350 },
                filter: "drop-shadow(0 18px 28px rgba(216, 59, 120, 0.2))",
              }}
            >
              <svg
                viewBox="0 0 360 320"
                className="h-auto w-full"
                role="img"
                aria-label="Interactive pastel pink 17th birthday cake with clickable candles"
              >
                <ellipse cx="180" cy="292" rx="146" ry="20" fill="#FCE4EC" />
                <ellipse
                  cx="180"
                  cy="288"
                  rx="132"
                  ry="14"
                  fill="#FFFFFF"
                  stroke="#F8BBD0"
                  strokeWidth="2"
                />

                <rect
                  x="58"
                  y="206"
                  width="244"
                  height="76"
                  rx="20"
                  fill="#FFB6D0"
                  stroke="#F06292"
                  strokeWidth="2"
                />
                <path
                  d="M58 220 C75 236 90 212 108 226 C125 240 142 214 160 228 C178 240 198 214 216 226 C234 238 254 212 272 224 C284 232 294 224 302 220 L302 214 C302 208 294 206 286 206 L74 206 C64 206 58 210 58 216 Z"
                  fill="#FFF7FA"
                />
                {[84, 116, 148, 180, 212, 244, 276].map((cx) => (
                  <circle key={cx} cx={cx} cy="272" r="5" fill="#FFF0F6" />
                ))}

                <rect
                  x="92"
                  y="142"
                  width="176"
                  height="66"
                  rx="18"
                  fill="#FFD1E3"
                  stroke="#F06292"
                  strokeWidth="2"
                />
                <path
                  d="M92 155 C108 168 122 148 138 160 C155 172 170 150 186 162 C202 174 220 150 238 160 C250 166 260 158 268 155 L268 148 C268 144 260 142 252 142 L108 142 C98 142 92 145 92 150 Z"
                  fill="#FFFFFF"
                />

                <rect
                  x="124"
                  y="88"
                  width="112"
                  height="56"
                  rx="16"
                  fill="#FFE5EF"
                  stroke="#F06292"
                  strokeWidth="2"
                />
                <path
                  d="M124 100 C138 112 150 94 164 105 C178 116 192 96 206 106 C218 114 228 104 236 100 L236 94 C236 90 228 88 220 88 L140 88 C130 88 124 91 124 96 Z"
                  fill="#FFFFFF"
                />

                <circle cx="136" cy="186" r="6" fill="#E75480" />
                <circle cx="180" cy="186" r="6" fill="#F48FB1" />
                <circle cx="224" cy="186" r="6" fill="#E75480" />
                <circle cx="144" cy="248" r="6" fill="#F06292" />
                <circle cx="216" cy="248" r="6" fill="#F06292" />

                <rect
                  x="157"
                  y="231"
                  width="46"
                  height="30"
                  rx="12"
                  fill="#FFF7FA"
                  stroke="#E75480"
                  strokeWidth="1.8"
                />
                <text
                  x="180"
                  y="251"
                  textAnchor="middle"
                  fill="#C2185B"
                  fontSize="16"
                  fontWeight="700"
                  fontFamily="serif"
                >
                  17
                </text>

                {/* Cake Slice Visual when cut */}
                {sliceCut && (
                  <g transform="translate(242, 240)">
                    <path
                      d="M0 32 L54 12 L62 42 L8 58 Z"
                      fill="#FFD1E3"
                      stroke="#E75480"
                      strokeWidth="2"
                    />
                    <path d="M0 32 L54 12 L48 4 Z" fill="#FFFFFF" />
                    <circle cx="38" cy="14" r="5" fill="#E75480" />
                  </g>
                )}

                <rect x="142" y="54" width="9" height="34" rx="4" fill="#F9A8C9" />
                <path d="M142 66 L151 62 M142 76 L151 72" stroke="#FFFFFF" strokeWidth="2" />
                <rect x="166" y="42" width="11" height="46" rx="5" fill="#F06292" />
                <path d="M166 56 L177 51 M166 70 L177 65" stroke="#FFE4EE" strokeWidth="2" />
                <rect x="184" y="42" width="11" height="46" rx="5" fill="#E9B97D" />
                <path d="M184 56 L195 51 M184 70 L195 65" stroke="#FFF8EB" strokeWidth="2" />
                <rect x="209" y="54" width="9" height="34" rx="4" fill="#F9A8C9" />
                <path d="M209 66 L218 62 M209 76 L218 72" stroke="#FFFFFF" strokeWidth="2" />

                <line x1="146.5" y1="54" x2="146.5" y2="48" stroke="#6D3B55" strokeWidth="2" />
                <line x1="171.5" y1="42" x2="171.5" y2="35" stroke="#6D3B55" strokeWidth="2" />
                <line x1="189.5" y1="42" x2="189.5" y2="35" stroke="#6D3B55" strokeWidth="2" />
                <line x1="213.5" y1="54" x2="213.5" y2="48" stroke="#6D3B55" strokeWidth="2" />

                {CANDLE_POSITIONS.map((pos) =>
                  litCandles[pos.id] ? (
                    <g
                      key={pos.id}
                      onClick={() => handleToggleOneCandle(pos.id)}
                      style={{ cursor: "pointer" }}
                    >
                      <circle
                        cx={pos.x}
                        cy={pos.y - 8}
                        r="14"
                        fill="rgba(255, 200, 110, 0.28)"
                      />
                      <path
                        d={`M${pos.x} ${pos.y - 18} C${pos.x + 6} ${pos.y - 10} ${pos.x + 5} ${pos.y - 2} ${pos.x} ${pos.y} C${pos.x - 5} ${pos.y - 2} ${pos.x - 6} ${pos.y - 10} ${pos.x} ${pos.y - 18} Z`}
                        fill="#FF9E44"
                        className="animate-flame"
                      />
                      <path
                        d={`M${pos.x} ${pos.y - 13} C${pos.x + 3} ${pos.y - 8} ${pos.x + 2.5} ${pos.y - 2} ${pos.x} ${pos.y - 1} C${pos.x - 2.5} ${pos.y - 2} ${pos.x - 3} ${pos.y - 8} ${pos.x} ${pos.y - 13} Z`}
                        fill="#FFF3B0"
                      />
                    </g>
                  ) : (
                    <g key={pos.id} className="animate-smoke">
                      <circle cx={pos.x} cy={pos.y - 3} r="4" fill="#E6C2D2" />
                      <circle
                        cx={pos.x + 4}
                        cy={pos.y - 12}
                        r="5"
                        fill="#F2D8E3"
                      />
                    </g>
                  ),
                )}
              </svg>
            </Box>

            <Stack
              direction="row"
              useFlexGap
              sx={{
                mt: 3,
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 1.5,
              }}
            >
              {anyLit ? (
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  startIcon={<AirIcon />}
                  onClick={handleBlowAllCandles}
                >
                  Blow Out All Candles
                </Button>
              ) : (
                <>
                  {!sliceCut && (
                    <Button
                      variant="contained"
                      color="primary"
                      size="large"
                      startIcon={<CakeIcon />}
                      onClick={handleCutSlice}
                    >
                      Cut First Cake Slice 🍰
                    </Button>
                  )}
                  <Button
                    variant="outlined"
                    color="primary"
                    size="large"
                    startIcon={<ReplayIcon />}
                    onClick={handleRelight}
                  >
                    Relight Candles
                  </Button>
                </>
              )}
            </Stack>

            <Collapse in={allOut} sx={{ width: "100%", mt: 3 }}>
              <Alert
                icon={<LocalFireDepartmentIcon sx={{ color: "#E59D5C" }} />}
                sx={{
                  borderRadius: "20px",
                  border: "1px solid #F8BCD4",
                  background:
                    "linear-gradient(90deg, #FFF0F6 0%, #FFF9FC 50%, #FFE8F1 100%)",
                  color: "text.primary",
                  justifyContent: "center",
                  textAlign: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "var(--font-script), cursive",
                    fontSize: "1.65rem",
                    color: "#C2185B",
                  }}
                >
                  {sliceCut
                    ? "First bite goes to our Birthday Queen, Lakshi! 🍰💗"
                    : "May every single wish come true, Lakshi!"}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {sliceCut
                    ? "Save a slice for your big sister too — Happy Sweet 17!"
                    : "Tap Cut First Cake Slice above to serve the birthday queen!"}
                </Typography>
              </Alert>
            </Collapse>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
