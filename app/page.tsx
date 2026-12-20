import CoverVideo from '@/components/layout/sections/CoverVideo';
import AboutMe from '@/components/layout/sections/about/AboutMe';
import Projects, { initialNumShownProjects } from '@/components/layout/sections/Projects';
import Contact from '@/components/layout/sections/contact/Contact';

async function Page({ searchParams }: { searchParams: Promise<{ shownProjects?: string }> }) {
  const resolvedSearchParams = await searchParams;
  const shownProjects = parseInt(resolvedSearchParams?.shownProjects ?? '', 10) || initialNumShownProjects;

  return (
    <>
      <CoverVideo />
      <div className="mx-auto flex max-w-7xl flex-col gap-24 px-4 py-20 sm:px-6 lg:gap-32 lg:px-8">
        <div className="sr-only">Anchor</div>
        <AboutMe />
        <Projects shownProjects={shownProjects} />
        <Contact />
      </div>
    </>
  );
}

export default Page;
