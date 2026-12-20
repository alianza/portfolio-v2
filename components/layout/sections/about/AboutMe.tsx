import { baseStyle, hiddenStyle, isImage, isVideo } from '@/lib/utils';
import { getIntros } from '@/lib/services/introService';
import TransitionScroll from '@/components/transitionScroll/TransitionScroll';
import AboutMdContent from '@/components/layout/sections/about/AboutMdContent';
import AboutImage from '@/components/layout/sections/about/AboutImage';

function AboutVideo({ title, media, fallbackMedia }) {
  return (
    <video key={title} className="w-full rounded shadow-lg" autoPlay loop muted playsInline>
      <source src={media} type={`video/${media.split('.').pop()}`} />
      {!!fallbackMedia && <source src={fallbackMedia} type={`video/${fallbackMedia.split('.').pop()}`} />}
    </video>
  );
}

const AboutMe = async () => {
  const intros = await getIntros();

  return (
    <section id="about" className="scroll-mt-28">
      <TransitionScroll
        baseStyle={{ ...baseStyle, transitionDuration: '1s' }}
        hiddenStyle={{ ...hiddenStyle, transform: 'none' }}
      >
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">About</p>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">A little about me and how I work.</h2>
        </div>
      </TransitionScroll>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {intros.map(({ title, content, media, fallbackMedia }) => (
          <TransitionScroll
            key={title}
            baseStyle={baseStyle}
            hiddenStyle={hiddenStyle}
            className="flex flex-col"
          >
            <article className="h-full overflow-hidden">
              <div className="overflow-hidden rounded-2xl bg-neutral-100">
                {isImage.some((ext) => media?.endsWith(ext)) ? (
                  <AboutImage title={title} media={media} fallbackMedia={fallbackMedia} />
                ) : (
                  isVideo.some((ext) => media?.endsWith(ext)) && (
                    <AboutVideo title={title} media={media} fallbackMedia={fallbackMedia} />
                  )
                )}
              </div>
              <div className="px-2 pb-3 pt-5">
                <h3 className="text-xl font-semibold">{title}</h3>
                <div className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-300">
                  <AboutMdContent content={content} />
                </div>
              </div>
            </article>
          </TransitionScroll>
        ))}
      </div>
    </section>
  );
};

export default AboutMe;
