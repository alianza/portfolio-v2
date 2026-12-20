'use client';

import Image from 'next/image';

function AboutImage({ title, media, fallbackMedia }: { title: string; media: string; fallbackMedia?: string }) {
  return (
    <Image
      key={title}
      src={media}
      alt={title}
      {...(fallbackMedia && {
        onError(e) {
          const target = e.currentTarget;
          target.onerror = null;
          target.src = fallbackMedia;
          target.srcset = fallbackMedia;
        },
      })}
      className="w-full rounded shadow-lg"
      quality={100}
      width={500}
      height={500}
    />
  );
}

export default AboutImage;
