import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./Home.scss";
import { PageFrame } from "../../components/pageFrame/PageFrame";
import { SectionHeading } from "../../components/pageFrame/SectionHeading";
import { ProjectCard } from "../../components/projectCard/ProjectCard";
import { bodySx, font, panelSx, textLinkSx } from "../../components/pageFrame/styles";
import { featuredSkills, profile } from "../../data/profile";
import { ExperienceList } from "../../data/experience/Experience";
import { Certifications } from "../../data/certifications/Certifications";
import { ProjectsList } from "../../data/projects/ProjectsList";
import { usePageTitle } from "../../hooks/usePageTitle";
import ProHeadshot from "../../images/pro headshot.jpeg";
import Gif from "../../images/homepage-animation.webp";

const leadRoles = [
  {
    kicker: "Now",
    experience: ExperienceList[0],
  },
  {
    kicker: "Previously",
    experience: ExperienceList[1],
  },
];

const leadCertification = Certifications[0];

function Home() {
  usePageTitle("");

  return (
    <PageFrame>
      <Box
        className="home-page"
        component={motion.div}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.15fr) minmax(280px, 0.85fr)" },
            gap: { xs: 4, md: 6 },
            alignItems: "center",
            mb: { xs: 6, md: 8 },
          }}
        >
          <Box>
            <Typography
              component="p"
              sx={{
                m: 0,
                color: "secondary.main",
                fontFamily: font,
                fontWeight: 700,
                fontSize: "0.78rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
              }}
            >
              {profile.title}
            </Typography>
            <Typography
              component="h1"
              sx={{
                m: 0,
                mt: 1.25,
                color: "tertiary.main",
                fontFamily: font,
                fontWeight: 800,
                fontSize: { xs: "3rem", sm: "4rem", md: "4.6rem" },
                lineHeight: 0.92,
                letterSpacing: "-0.04em",
              }}
            >
              {profile.name}
            </Typography>
            <Typography
              component="p"
              sx={{
                m: 0,
                mt: 1.5,
                color: "text.body",
                fontFamily: font,
                fontWeight: 700,
                fontSize: "1.05rem",
              }}
            >
              {profile.shortName} for short · {profile.location}
            </Typography>
            <Typography
              component="p"
              sx={{ ...bodySx, maxWidth: 620, mt: 2.5, fontSize: { xs: "1.05rem", md: "1.15rem" } }}
            >
              {profile.summary}
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1.5,
                mt: 3.5,
              }}
            >
              <Button
                component={Link}
                to="/Experience#work"
                variant="contained"
                sx={{
                  backgroundColor: "tertiary.main",
                  color: "#0A1828",
                  fontFamily: font,
                  fontWeight: 800,
                  borderRadius: "999px",
                  px: 2.6,
                  py: 1.1,
                  boxShadow: "none",
                  "&:hover": { backgroundColor: "tertiary.dark", boxShadow: "none" },
                }}
              >
                View experience
              </Button>
              <Button
                component={Link}
                to="/Contact"
                variant="outlined"
                sx={{
                  color: "tertiary.main",
                  borderColor: "rgba(191, 161, 129, 0.7)",
                  fontFamily: font,
                  fontWeight: 800,
                  borderRadius: "999px",
                  px: 2.6,
                  py: 1.1,
                  "&:hover": {
                    borderColor: "tertiary.main",
                    backgroundColor: "rgba(191, 161, 129, 0.08)",
                  },
                }}
              >
                Get in touch
              </Button>
            </Box>
            <Box sx={{ display: "flex", gap: 2.5, mt: 2.5 }}>
              <Box
                component="a"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                sx={textLinkSx}
              >
                LinkedIn
              </Box>
              <Box
                component="a"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                sx={textLinkSx}
              >
                GitHub
              </Box>
            </Box>
          </Box>

          <Box sx={{ width: "100%", maxWidth: 420, mx: { xs: "auto", md: 0 }, justifySelf: { md: "end" }, pr: "14px", pb: "14px" }}>
            <Box sx={{ position: "relative", width: "100%" }}>
              <Box
                aria-hidden
                sx={{
                  position: "absolute",
                  inset: "12px -12px -12px 12px",
                  border: "1.5px solid",
                  borderColor: "tertiary.main",
                  borderRadius: "28px",
                }}
              />
              <Box
                component="img"
                src={ProHeadshot}
                alt={`Portrait of ${profile.name}`}
                sx={{
                  position: "relative",
                  display: "block",
                  width: "100%",
                  aspectRatio: "1",
                  objectFit: "cover",
                  borderRadius: "28px",
                }}
              />
            </Box>
            <Box
              component="img"
              src={Gif}
              alt="Animated greeting from Abiodun"
              sx={{
                display: "block",
                width: "auto",
                maxWidth: "100%",
                height: { xs: 188, md: 220 },
                mx: "auto",
                mt: { xs: 3, md: 6 },
                objectFit: "contain",
                backgroundColor: "transparent",
              }}
            />
          </Box>
        </Box>

        <Box component="section" aria-labelledby="at-a-glance" sx={{ mb: { xs: 6, md: 8 } }}>
          <SectionHeading id="at-a-glance" eyebrow="Proof" title="At a glance" />
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
              gap: 2,
            }}
          >
            {leadRoles.map(({ kicker, experience }) => (
              <Box
                key={experience.company}
                component={Link}
                to="/Experience#work"
                sx={{
                  ...panelSx,
                  p: 2.5,
                  textDecoration: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                  minHeight: 210,
                  transition: "border-color 0.2s ease, transform 0.2s ease",
                  "&:hover": {
                    borderColor: "rgba(191, 161, 129, 0.7)",
                    transform: "translateY(-3px)",
                  },
                }}
              >
                <Typography sx={{ m: 0, ...textKicker }}>{kicker}</Typography>
                <Typography
                  component="h3"
                  sx={{ m: 0, color: "tertiary.main", fontFamily: font, fontWeight: 800, fontSize: "1.2rem", letterSpacing: "-0.02em" }}
                >
                  {experience.role}
                </Typography>
                <Typography sx={{ m: 0, color: "#d7e3ea", fontFamily: font, fontWeight: 700 }}>
                  {experience.company}
                </Typography>
                <Typography sx={{ m: 0, color: "secondary.main", fontFamily: font, fontWeight: 700, fontSize: "0.92rem" }}>
                  {experience.date}
                </Typography>
                <Typography
                  sx={{
                    ...bodySx,
                    fontSize: "0.95rem",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {experience.Responsibilities[0]}
                </Typography>
              </Box>
            ))}
            <Box
              component={Link}
              to="/Experience#certifications"
              sx={{
                ...panelSx,
                p: 2.5,
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                gap: 1,
                minHeight: 210,
                transition: "border-color 0.2s ease, transform 0.2s ease",
                "&:hover": {
                  borderColor: "rgba(191, 161, 129, 0.7)",
                  transform: "translateY(-3px)",
                },
              }}
            >
              <Typography sx={{ m: 0, ...textKicker }}>Credential</Typography>
              <Typography
                component="h3"
                sx={{ m: 0, color: "tertiary.main", fontFamily: font, fontWeight: 800, fontSize: "1.2rem", letterSpacing: "-0.02em" }}
              >
                {leadCertification.name}
              </Typography>
              <Typography sx={{ m: 0, color: "secondary.main", fontFamily: font, fontWeight: 700, fontSize: "0.92rem" }}>
                {leadCertification.acquired} – {leadCertification.expiration}
              </Typography>
              <Typography sx={{ ...bodySx, fontSize: "0.95rem" }}>
                Also certified in AWS Developer Associate, AWS Cloud Practitioner, Azure Fundamentals, and IBM Cloud.
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box component="section" aria-labelledby="selected-work" sx={{ mb: { xs: 6, md: 8 } }}>
          <SectionHeading
            id="selected-work"
            eyebrow="Work samples"
            title="Selected work"
            action={
              <Box component={Link} to="/Projects" sx={textLinkSx}>
                All projects
              </Box>
            }
          />
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
            }}
          >
            {ProjectsList.map((project) => (
              <ProjectCard key={project.id} project={project} compact />
            ))}
          </Box>
        </Box>

        <Box component="section" aria-labelledby="skill-snapshot">
          <SectionHeading
            id="skill-snapshot"
            eyebrow="Stack"
            title="Skills hiring teams ask about"
            action={
              <Box component={Link} to="/Experience#skills" sx={textLinkSx}>
                Full skill list
              </Box>
            }
          />
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {featuredSkills.map((skill) => (
              <Box
                key={skill}
                sx={{
                  px: 1.4,
                  py: 0.7,
                  borderRadius: "999px",
                  border: "1px solid rgba(23, 133, 130, 0.5)",
                  color: "#d7e3ea",
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: "0.95rem",
                }}
              >
                {skill}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </PageFrame>
  );
}

const textKicker = {
  color: "secondary.main",
  fontFamily: font,
  fontWeight: 700,
  fontSize: "0.75rem",
  letterSpacing: "0.14em",
  textTransform: "uppercase",
};

export default Home;
