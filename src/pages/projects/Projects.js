import { Box } from "@mui/material";
import "./Projects.scss";
import { PageFrame } from "../../components/pageFrame/PageFrame";
import { PageHeader } from "../../components/pageFrame/PageHeader";
import { ProjectCard } from "../../components/projectCard/ProjectCard";
import { ProjectsList } from "../../data/projects/ProjectsList";
import { usePageTitle } from "../../hooks/usePageTitle";

function Projects() {
  usePageTitle("Projects");

  return (
    <PageFrame>
      <Box className="projects-page">
        <PageHeader
          eyebrow="Projects"
          title="Past work"
          lede="Client commissions and concepts, each linked to the live site. Open any card to see the work in the browser."
        />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 2.5,
          }}
        >
          {ProjectsList.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </Box>
      </Box>
    </PageFrame>
  );
}

export default Projects;
