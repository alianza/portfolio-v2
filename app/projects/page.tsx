import { getProjects } from '@/lib/services/projectsService';
import ProjectPreview from '@/components/previews/ProjectPreview';

async function projectPage({}) {
  const projects = await getProjects({ content: false });

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <section className="w-full">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Portfolio</p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Experiences & projects
        </h1>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectPreview key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default projectPage;
