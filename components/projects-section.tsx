import { FeaturedProjectCard } from "@/components/project-showcase";
import { OtherProjectsStrip } from "@/components/other-projects-strip";
import { projects } from "@/lib/site-data";

async function getEndpointStars() {
  try {
    const response = await fetch("https://api.github.com/repos/Bytepute/endpointForge", {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 900 },
    });
    if (!response.ok) return 23;
    const repository: { stargazers_count?: number } = await response.json();
    return Math.max(repository.stargazers_count ?? 23, 23);
  } catch {
    return 23;
  }
}

export async function ProjectsSection() {
  const endpointStars = await getEndpointStars();
  const featuredProjects = projects.filter((project) => project.tier === "featured");
  const otherProjects = projects.filter((project) => project.tier === "other");

  return (
    <section id="projects" aria-labelledby="projects-heading" className="portfolio-section">
      <div className="portfolio-section-heading">
        <h2 id="projects-heading">Featured work</h2>
      </div>
      <div className="flex flex-col gap-4">
        {featuredProjects.map((project, index) => (
          <FeaturedProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
      <OtherProjectsStrip projects={otherProjects} endpointStars={endpointStars} />
    </section>
  );
}
