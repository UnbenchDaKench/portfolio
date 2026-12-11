import { Box, Typography } from "@mui/material";
import { ExperienceList } from "../../data/experience/Experience";
import { bodySx, font, panelSx } from "../../components/pageFrame/styles";

function ExperienceSection() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {ExperienceList.map((experience) => {
        const isCurrent = experience.date.toLowerCase().includes("present");

        return (
          <Box
            key={`${experience.company}-${experience.date}`}
            sx={{
              ...panelSx,
              p: { xs: 2.25, md: 3 },
              borderLeft: isCurrent ? "3px solid #BFA181" : "1px solid rgba(191, 161, 129, 0.22)",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                justifyContent: "space-between",
                gap: 1,
                alignItems: { sm: "baseline" },
              }}
            >
              <Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap" }}>
                  <Typography
                    component="h3"
                    sx={{
                      m: 0,
                      color: "tertiary.main",
                      fontFamily: font,
                      fontWeight: 800,
                      fontSize: { xs: "1.25rem", md: "1.45rem" },
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {experience.role}
                  </Typography>
                  {isCurrent && (
                    <Box
                      component="span"
                      sx={{
                        px: 1,
                        py: 0.2,
                        borderRadius: "999px",
                        backgroundColor: "rgba(23, 133, 130, 0.2)",
                        color: "secondary.main",
                        fontFamily: font,
                        fontWeight: 800,
                        fontSize: "0.72rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      Current
                    </Box>
                  )}
                </Box>
                <Typography
                  sx={{ m: 0, mt: 0.4, color: "#d7e3ea", fontFamily: font, fontWeight: 700, fontSize: "1.05rem" }}
                >
                  {experience.company}
                </Typography>
              </Box>
              <Typography
                sx={{
                  m: 0,
                  color: "secondary.main",
                  fontFamily: font,
                  fontWeight: 700,
                  fontSize: "0.92rem",
                }}
              >
                {experience.date}
              </Typography>
            </Box>
            <Box
              component="ul"
              sx={{
                m: 0,
                mt: 1.75,
                pl: 2.2,
                "& li": {
                  ...bodySx,
                  mb: 1,
                  pl: 0.4,
                },
                "& li::marker": {
                  color: "#BFA181",
                },
              }}
            >
              {experience.Responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}

export default ExperienceSection;
