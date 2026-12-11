export const font = "League Spartan";

export const eyebrowSx = {
  m: 0,
  color: "secondary.main",
  fontFamily: font,
  fontWeight: 700,
  fontSize: "0.78rem",
  letterSpacing: "0.16em",
  textTransform: "uppercase",
};

export const h2Sx = {
  m: 0,
  mt: 0.75,
  color: "tertiary.main",
  fontFamily: font,
  fontWeight: 800,
  fontSize: { xs: "1.65rem", md: "2rem" },
  letterSpacing: "-0.03em",
  lineHeight: 1.05,
};

export const bodySx = {
  m: 0,
  color: "text.body",
  fontFamily: font,
  fontWeight: 600,
  fontSize: "1.05rem",
  lineHeight: 1.65,
};

export const panelSx = {
  backgroundColor: "rgba(19, 46, 77, 0.72)",
  border: "1px solid rgba(191, 161, 129, 0.22)",
  borderRadius: "18px",
};

export const textLinkSx = {
  color: "secondary.main",
  fontFamily: font,
  fontWeight: 700,
  textDecoration: "none",
  borderBottom: "1px solid rgba(23, 133, 130, 0.55)",
  "&:hover": {
    color: "tertiary.main",
    borderBottomColor: "tertiary.main",
  },
};
