import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import SocialIcons from "../socialIcons/SocialIcons";
import { font, textLinkSx } from "../pageFrame/styles";
import { profile } from "../../data/profile";

const links = [
  { label: "About", to: "/About" },
  { label: "Experience", to: "/Experience" },
  { label: "Projects", to: "/Projects" },
  { label: "Contact", to: "/Contact" },
];

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: "1px solid rgba(191, 161, 129, 0.18)",
        px: { xs: 2.5, sm: 4 },
        py: 4,
        textAlign: "left",
      }}
    >
      <Box
        sx={{
          maxWidth: 1120,
          mx: "auto",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          gap: 3,
          alignItems: { md: "center" },
        }}
      >
        <Box>
          <Typography
            sx={{
              color: "tertiary.main",
              fontFamily: font,
              fontWeight: 800,
              fontSize: "1.15rem",
              letterSpacing: "-0.02em",
            }}
          >
            {profile.name}
          </Typography>
          <Typography sx={{ color: "text.body", fontFamily: font, fontWeight: 600, mt: 0.4 }}>
            {profile.title} · {profile.location}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center" }}>
          {links.map((link) => (
            <Box key={link.to} component={Link} to={link.to} sx={textLinkSx}>
              {link.label}
            </Box>
          ))}
          <SocialIcons />
        </Box>
      </Box>
      <Typography
        sx={{
          maxWidth: 1120,
          mx: "auto",
          mt: 3,
          color: "text.body",
          fontFamily: font,
          fontSize: "0.8rem",
          fontWeight: 600,
        }}
      >
        Built and designed by Abiodun Oladoyin. All rights reserved. ©
      </Typography>
    </Box>
  );
}

export default Footer;
