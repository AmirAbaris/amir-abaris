import { AnimatedProject } from "@/components/animated-project";
import { projects } from "@/lib/site-data";

async function getEndpointStars() {
  try {
    const response = await fetch("https://api.github.com/repos/Bytepute/endpointForge", {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 900 },
    });
    if (!response.ok) return 21;
    const repository: { stargazers_count?: number } = await response.json();
    return Math.max(repository.stargazers_count ?? 21, 21);
  } catch {
    return 21;
  }
}

export async function ProjectsSection() {
  const endpointStars = await getEndpointStars();
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="pixel-section-heading">
        <h2 id="projects-heading">Projects</h2>
        <span className="pixel-section-line" aria-hidden="true" />
        <span className="font-pixel text-xs uppercase tracking-[0.06em] text-muted-foreground">
          {projects.length} BUILDS
        </span>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <AnimatedProject
            key={project.title}
            project={project}
            index={index}
            stars={project.showGitHubStars ? endpointStars : null}
          />
        ))}
      </div>
    </section>
  );
}
