import React, { useState } from "react";
import { AppBar, Toolbar, IconButton, Box, Button, Drawer, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import SocialIcons from "../socialIcons/SocialIcons";
import { font } from "../pageFrame/styles";
import { profile } from "../../data/profile";

const pages = ["Home", "About", "Experience", "Projects"];

function pathFor(page) {
  return page === "Home" ? "/" : `/${page}`;
}

function Navbar(props) {
  const { window } = props;
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const isActive = (page) => location.pathname === pathFor(page);
  const contactActive = location.pathname === "/Contact";

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      sx={{
        textAlign: "left",
        backgroundColor: "primary.main",
        height: "100%",
        px: 3,
        pt: 3,
        display: "flex",
        flexDirection: "column",
        gap: 0.5,
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography sx={{ color: "tertiary.main", fontFamily: font, fontWeight: 800, fontSize: "1.25rem" }}>
          {profile.name}
        </Typography>
        <IconButton aria-label="Close menu" sx={{ color: "secondary.main" }}>
          <CloseIcon />
        </IconButton>
      </Box>
      {pages.map((page) => (
        <Button
          key={page}
          component={Link}
          to={pathFor(page)}
          sx={{
            justifyContent: "flex-start",
            color: isActive(page) ? "tertiary.main" : "secondary.main",
            fontFamily: font,
            fontWeight: 700,
            fontSize: "1.15rem",
            py: 1.2,
          }}
        >
          {page}
        </Button>
      ))}
      <Button
        component={Link}
        to="/Contact"
        variant="contained"
        sx={{
          mt: 2,
          backgroundColor: "tertiary.main",
          color: "#0A1828",
          fontFamily: font,
          fontWeight: 800,
          borderRadius: "999px",
          "&:hover": { backgroundColor: "tertiary.dark" },
        }}
      >
        Get in touch
      </Button>
      <Box sx={{ mt: 3 }}>
        <SocialIcons />
      </Box>
    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  return (
    <AppBar
      component="header"
      elevation={0}
      sx={{
        zIndex: 10,
        backgroundColor: "rgba(10, 24, 40, 0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(191, 161, 129, 0.18)",
      }}
    >
      <Toolbar
        sx={{
          minHeight: "64px !important",
          maxWidth: 1120,
          width: "100%",
          mx: "auto",
          px: { xs: 2, sm: 4 },
          gap: 1,
          textAlign: "left",
        }}
      >
        <IconButton
          edge="start"
          color="inherit"
          aria-label="Open menu"
          onClick={handleDrawerToggle}
          sx={{ display: { md: "none" }, color: "secondary.main" }}
        >
          <MenuIcon />
        </IconButton>

        <Typography
          component={Link}
          to="/"
          sx={{
            color: "tertiary.main",
            fontFamily: font,
            fontWeight: 800,
            fontSize: { xs: "1.15rem", sm: "1.3rem" },
            letterSpacing: "-0.03em",
            textDecoration: "none",
            mr: { md: 3 },
          }}
        >
          Abiodun
        </Typography>

        <Box
          component="nav"
          aria-label="Primary"
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 0.5,
            flexGrow: 1,
          }}
        >
          {pages.map((page) => (
            <Button
              key={page}
              component={Link}
              to={pathFor(page)}
              aria-current={isActive(page) ? "page" : undefined}
              sx={{
                color: isActive(page) ? "tertiary.main" : "secondary.main",
                fontFamily: font,
                fontWeight: 700,
                position: "relative",
                "&::after": isActive(page)
                  ? {
                      content: '""',
                      position: "absolute",
                      bottom: 6,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "55%",
                      height: "2px",
                      backgroundColor: "tertiary.main",
                    }
                  : {},
              }}
            >
              {page}
            </Button>
          ))}
        </Box>

        <Box sx={{ flexGrow: { xs: 1, md: 0 } }} />

        <Button
          component={Link}
          to="/Contact"
          aria-current={contactActive ? "page" : undefined}
          variant="contained"
          sx={{
            display: { xs: "none", sm: "inline-flex" },
            backgroundColor: "tertiary.main",
            color: "#0A1828",
            fontFamily: font,
            fontWeight: 800,
            borderRadius: "999px",
            px: 2.2,
            boxShadow: "none",
            "&:hover": { backgroundColor: "tertiary.dark", boxShadow: "none" },
          }}
        >
          Get in touch
        </Button>

        <Box sx={{ display: { xs: "none", md: "flex" } }}>
          <SocialIcons />
        </Box>
      </Toolbar>
      <Drawer
        container={container}
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: 280,
            backgroundColor: "primary.main",
          },
        }}
      >
        {drawer}
      </Drawer>
    </AppBar>
  );
}

export default Navbar;
