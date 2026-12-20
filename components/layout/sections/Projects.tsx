import { baseStyle, hiddenStyle } from '@/lib/utils';
import ProjectPreview from '@/components/previews/ProjectPreview';
import { getProjects } from '@/lib/services/projectsService';
import TransitionScroll from '@/components/transitionScroll/TransitionScroll';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const initialNumShownProjects = 6;

async function Projects({ shownProjects = initialNumShownProjects }: { shownProjects?: number }) {
  const projects = await getProjects({ content: false });
  const allProjectsVisible = projects.length <= shownProjects;

  return (
    <section id="experiences" className="scroll-mt-28">
      <TransitionScroll
        baseStyle={{ ...baseStyle, transitionDuration: '1s' }}
        hiddenStyle={{ ...hiddenStyle, transform: 'none' }}
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Selected work</p>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Experiences & projects</h2>
          </div>
        </div>
      </TransitionScroll>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, shownProjects).map((project) => (
          <ProjectPreview key={project.id} project={project} />
        ))}
        {projects.slice(shownProjects, initialNumShownProjects + shownProjects).map((project) => (
          <ProjectPreview key={project.id} project={project} preLoad />
        ))}
      </div>

      <TransitionScroll baseStyle={baseStyle} hiddenStyle={hiddenStyle} className="mt-8 flex justify-center">
        {allProjectsVisible ? (
          <Link className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal-600 px-5 text-sm font-semibold text-neutral-50 shadow-sm transition hover:bg-teal-500" href={`/projects`}>
            See all projects <ArrowRight className="size-4" />
          </Link>
        ) : (
          <Link
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-teal-600 px-5 text-sm font-semibold text-neutral-50 shadow-sm transition hover:bg-teal-500"
            scroll={false}
            href={`?shownProjects=${shownProjects + initialNumShownProjects}`}
          >
            See more <ArrowRight className="size-4" />
          </Link>
        )}
      </TransitionScroll>
    </section>
  );
}

export default Projects;
