import { Box, Typography } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { font, panelSx } from "../pageFrame/styles";

const categoryLabels = {
  comissions: "Commission",
  concepts: "Concept",
};

export function ProjectCard({ project, compact = false }) {
  const label = categoryLabels[project.category] || project.category;

  return (
    <Box
      component="a"
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      sx={{
        ...panelSx,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        textDecoration: "none",
        color: "inherit",
        height: "100%",
        transition: "transform 0.25s ease, border-color 0.25s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          borderColor: "rgba(191, 161, 129, 0.75)",
        },
      }}
    >
      <Box
        component="img"
        src={project.image}
        alt=""
        sx={{
          width: "100%",
          aspectRatio: compact ? "16 / 9" : "16 / 10",
          objectFit: "cover",
          objectPosition: "top",
          display: "block",
          backgroundColor: "#07111c",
        }}
      />
      <Box sx={{ p: compact ? 1.75 : 2.25, textAlign: "left" }}>
        <Typography
          component="p"
          sx={{
            m: 0,
            color: "secondary.main",
            fontFamily: font,
            fontWeight: 700,
            fontSize: "0.72rem",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </Typography>
        <Typography
          component="h3"
          sx={{
            m: 0,
            mt: 0.6,
            color: "tertiary.main",
            fontFamily: font,
            fontWeight: 800,
            fontSize: compact ? "1.05rem" : "1.35rem",
            letterSpacing: "-0.02em",
          }}
        >
          {project.name}
        </Typography>
        <Typography
          component="p"
          sx={{
            m: 0,
            mt: 1.25,
            display: "inline-flex",
            alignItems: "center",
            gap: 0.5,
            color: "text.body",
            fontFamily: font,
            fontWeight: 700,
            fontSize: "0.92rem",
          }}
        >
          View live site
          <OpenInNewIcon sx={{ fontSize: "0.95rem" }} />
        </Typography>
      </Box>
    </Box>
  );
}
