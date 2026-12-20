import { hiddenStyle, baseStyle, blurDataURL } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import StartEndDateLabel from '@/components/common/StartEndDateLabel';
import TransitionScroll from '@/components/transitionScroll/TransitionScroll';
import type { Project } from '@/lib/services/projectsService';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectPreview({ project, preLoad = false }: { project: Project; preLoad?: boolean }) {
  const { id, thumbnail, type, title, startDate, endDate, description } = project;
  let className = '';

  if (preLoad) {
    className = `pointer-events-none invisible absolute h-0 overflow-hidden`;
  }

  return (
    <TransitionScroll
      key={id}
      baseStyle={baseStyle}
      hiddenStyle={hiddenStyle}
      {...(preLoad && { showStyle: { opacity: 0 } })}
      {...{ className }}
    >
      <Link href={`/projects/${id}`} className="group relative block overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-200/40 bg-neutral-100 shadow-sm transition group-hover:border-neutral-300/60 group-hover:shadow-lg group-hover:shadow-neutral-950/5">
          <Image
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          alt={`${title} thumbnail`}
          title={`${type} project: ${title}`}
          width={500}
          height={500}
          src={thumbnail}
          placeholder="blur"
          blurDataURL={blurDataURL}
          />
          <span className="absolute left-3 top-3 rounded-full border border-neutral-50/50 bg-neutral-50/90 px-2.5 py-1 text-xs font-semibold text-neutral-800 backdrop-blur">
            {type}
          </span>
          <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-neutral-950 text-neutral-50 opacity-0 transition group-hover:opacity-100">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </Link>
      <div className="px-1 pb-2 pt-4">
        <Link href={`/projects/${id}`} className="text-xl font-semibold tracking-tight">
          {title}
        </Link>
        <div className="mt-2 text-sm text-neutral-500">
          <StartEndDateLabel startDate={startDate} endDate={endDate} />
        </div>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-600" title={description?.length > 120 ? description : ''}>
          {description}
        </p>
      </div>
    </TransitionScroll>
  );
}
