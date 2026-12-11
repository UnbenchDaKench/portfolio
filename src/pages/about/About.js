import { Box, Typography } from "@mui/material";
import "./About.scss";
import { PageFrame } from "../../components/pageFrame/PageFrame";
import { PageHeader } from "../../components/pageFrame/PageHeader";
import DroppingImage from "../../components/droppingImage/DroppingImage";
import { bodySx, font, panelSx } from "../../components/pageFrame/styles";
import { profile } from "../../data/profile";
import { usePageTitle } from "../../hooks/usePageTitle";
import ProHeadshot from "../../images/pro headshot.jpeg";

const facts = [
  { label: "Based in", value: profile.location },
  { label: "Currently", value: `${profile.title}, ${profile.employer}` },
  { label: "Focus", value: "React, Vue, Angular, Java, ASP.NET, Node.js, AWS" },
];

function About() {
  usePageTitle("About");

  return (
    <PageFrame>
      <Box className="about-page">
        <PageHeader eyebrow="About" title="A little bit about me," />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "auto minmax(0, 1fr)" },
            gap: { xs: 3, md: 5 },
            alignItems: "start",
          }}
        >
          <Box sx={{ justifySelf: { xs: "center", md: "start" } }}>
            <DroppingImage image={ProHeadshot} alt={`Portrait of ${profile.name}`} />
          </Box>
          <Box sx={{ maxWidth: 720 }}>
            <Typography sx={bodySx}>
              My name is Abiodun (Abé for short) and I am a passionate full-stack
              developer currently based in Halifax, Nova Scotia. And working full
              time for the Government of Nova Scotia.
            </Typography>
            <Typography sx={{ ...bodySx, mt: 2.5 }}>
              I hold extensive experience in various web development frameworks
              and technologies, including React, Vue, and Angular for building
              vibrant and responsive UI's, while on the backend I am proficient in
              Java (spring boot), and Node.js (express). Through my experience
              with AWS and other cloud services coupled with these technologies, I
              have successfully deployed and managed cloud-based applications,
              ensuring their reliability and accessibility.
            </Typography>
            <Typography
              component="p"
              sx={{
                m: 0,
                mt: 3.5,
                color: "secondary.main",
                fontFamily: font,
                fontWeight: 700,
                fontSize: "0.78rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
              }}
            >
              Outside of work
            </Typography>
            <Typography sx={{ ...bodySx, mt: 1.25 }}>
              When I am not drowning myself in work, I enjoy going on fishing
              trips, especially to new spots I haven't tried. I also love video
              games, which with my line of work, means I am in front of a computer
              90% of the time.
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
            gap: 2,
            mt: { xs: 4, md: 6 },
          }}
        >
          {facts.map((fact) => (
            <Box key={fact.label} sx={{ ...panelSx, p: 2.25 }}>
              <Typography
                sx={{
                  m: 0,
                  color: "secondary.main",
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                {fact.label}
              </Typography>
              <Typography
                sx={{
                  m: 0,
                  mt: 0.8,
                  color: "tertiary.main",
                  fontFamily: font,
                  fontWeight: 800,
                  fontSize: "1.05rem",
                  lineHeight: 1.35,
                }}
              >
                {fact.value}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </PageFrame>
  );
}

export default About;
