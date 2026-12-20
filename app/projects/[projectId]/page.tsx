import MdContent from '@/components/mdContent/MdContent';
import { getProject, getProjectIds } from '@/lib/services/projectsService';
import config from '@/content/config.json';

export async function generateStaticParams() {
  const projectIds = await getProjectIds();

  return projectIds.map((projectId) => ({ projectId }));
}

export async function generateMetadata({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const project = await getProject(projectId);

  return {
    title: `${config.siteTitle} ${project.title}`,
    description: project.description,
  };
}

async function Project({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const project = await getProject(projectId);

  project.content = project.content.replaceAll(
    /<a href="([^"]+)">/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer">',
  );

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-neutral-200/60 bg-neutral-50 p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-8">
        <MdContent content={project} />
      </div>
    </div>
  );
}

export default Project;
