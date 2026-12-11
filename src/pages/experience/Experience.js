import { useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";
import "./Experience.scss";
import { PageFrame } from "../../components/pageFrame/PageFrame";
import { PageHeader } from "../../components/pageFrame/PageHeader";
import { SectionHeading } from "../../components/pageFrame/SectionHeading";
import { bodySx, font, panelSx } from "../../components/pageFrame/styles";
import { SkillGroups } from "../../data/skills/Skills";
import { Certifications } from "../../data/certifications/Certifications";
import ExperienceSection from "../../sections/experienceSection/ExperienceSection";
import { usePageTitle } from "../../hooks/usePageTitle";

function Experience() {
  const location = useLocation();
  usePageTitle("Experience");

  useEffect(() => {
    if (!location.hash) return undefined;
    const id = location.hash.slice(1);
    const timer = window.setTimeout(() => {
      const node = document.getElementById(id);
      if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <PageFrame>
      <Box className="experience-page">
        <PageHeader
          eyebrow="Career"
          title="Experience"
          lede="Roles from the Government of Nova Scotia and IBM Canada through earlier client work, support, and independent projects."
        />

        <Box component="section" id="work" aria-labelledby="work-heading" sx={{ scrollMarginTop: "96px", mb: { xs: 6, md: 8 } }}>
          <SectionHeading id="work-heading" eyebrow="Resume" title="Work experience" />
          <ExperienceSection />
        </Box>

        <Box
          component="section"
          id="certifications"
          aria-labelledby="certifications-heading"
          sx={{ scrollMarginTop: "96px", mb: { xs: 6, md: 8 } }}
        >
          <SectionHeading id="certifications-heading" eyebrow="Credentials" title="Certifications" />
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 2,
            }}
          >
            {Certifications.map((certification) => (
              <Box key={certification.name} sx={{ ...panelSx, p: 2.5 }}>
                <Typography
                  component="h3"
                  sx={{
                    m: 0,
                    color: "tertiary.main",
                    fontFamily: font,
                    fontWeight: 800,
                    fontSize: "1.15rem",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {certification.name}
                </Typography>
                <Typography sx={{ ...bodySx, mt: 1, fontSize: "0.98rem" }}>
                  Acquired {certification.acquired}
                </Typography>
                <Typography sx={{ ...bodySx, fontSize: "0.98rem" }}>
                  Expires {certification.expiration}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box component="section" id="skills" aria-labelledby="skills-heading" sx={{ scrollMarginTop: "96px" }}>
          <SectionHeading id="skills-heading" eyebrow="Toolkit" title="Key skills" />
          <Typography sx={{ ...bodySx, mb: 2.5, maxWidth: 640 }}>
            The full set, grouped the way a hiring team usually searches: languages, product stacks, cloud, and security.
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 2,
            }}
          >
            {SkillGroups.map((group) => (
              <Box key={group.label} sx={{ ...panelSx, p: 2.5 }}>
                <Typography
                  component="h3"
                  sx={{
                    m: 0,
                    mb: 1.5,
                    color: "tertiary.main",
                    fontFamily: font,
                    fontWeight: 800,
                    fontSize: "1.05rem",
                  }}
                >
                  {group.label}
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {group.items.map((skill) => (
                    <Box
                      key={skill}
                      sx={{
                        px: 1.2,
                        py: 0.45,
                        borderRadius: "999px",
                        border: "1px solid rgba(23, 133, 130, 0.45)",
                        color: "#d7e3ea",
                        fontFamily: font,
                        fontWeight: 700,
                        fontSize: "0.9rem",
                      }}
                    >
                      {skill}
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </PageFrame>
  );
}

export default Experience;
