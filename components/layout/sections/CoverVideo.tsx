import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CoverVideo = () => {
  return (
    <section className="relative isolate min-h-[680px] overflow-hidden bg-neutral-950 pt-24 text-neutral-50 sm:min-h-[720px]">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-55"
        autoPlay
        playsInline
        muted
        loop
        aria-hidden="true"
      >
        <source src="/cover_video_1.webm" type="video/webm" />
        <source src="/cover_video_1.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_30%,rgba(20,184,166,0.12),transparent_32%),linear-gradient(135deg,rgba(9,9,11,0.82)_0%,rgba(9,9,11,0.58)_58%,rgba(9,9,11,0.72)_100%)]" />

      <div className="mx-auto grid min-h-[610px] max-w-7xl items-center gap-12 px-4 pb-16 sm:min-h-[650px] sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-50/10 bg-neutral-50/5 px-3 py-1.5 text-sm text-neutral-200 backdrop-blur">
            <span className="size-2 rounded-full bg-teal-400 shadow-[0_0_16px_rgba(45,212,191,0.8)]" />
            Available for software engineering work
          </div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-teal-300">
            Full-stack developer
          </p>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            Jan-Willem
            <span className="block text-neutral-400">van Bremen</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-neutral-300 sm:text-xl">
            I build thoughtful digital products with a focus on useful details, reliable engineering and clear interfaces.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#experiences">
              <Button size="lg" className="h-12">
                Explore my work <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/#contact">
              <Button size="lg" variant="outline" className="h-12 border-neutral-50/15 bg-neutral-50/5 text-neutral-50 hover:border-neutral-50/25 hover:bg-neutral-50/10">
                Get in touch
              </Button>
            </Link>
          </div>
        </div>

        <div className="relative mx-auto hidden w-full max-w-[420px] lg:block">
          <div className="absolute -inset-4 rounded-[2rem] bg-teal-400/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-neutral-50/10 bg-neutral-50/5 p-2 shadow-2xl backdrop-blur">
            <Image
              src="/assets/portrait.webp"
              alt="Portrait of Jan-Willem van Bremen"
              width={512}
              height={512}
              priority
              className="aspect-square w-full rounded-[1.4rem] object-cover"
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/Sc3aNAAAAABJRU5ErkJggg=="
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-neutral-50/10 bg-neutral-950/75 px-4 py-3 backdrop-blur-lg">
              <div>
                <p className="text-xs text-neutral-400">Based in</p>
                <p className="text-sm font-semibold">Amsterdam, NL</p>
              </div>
              <span className="grid size-10 place-items-center rounded-full bg-teal-500 text-neutral-50">
                <ArrowDown className="size-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoverVideo;
