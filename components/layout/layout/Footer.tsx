import React from 'react';
import config from '@/content/config.json';
import { isExternalLink } from '@/lib/utils';
import Link from 'next/link';

export default function Footer({}) {
  const getProps = (url) => (isExternalLink(url) ? { target: '_blank', rel: 'noopener noreferrer' } : {});

  return (
    <footer id="footer" className="mt-auto border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <Link className="flex items-center gap-2.5 font-semibold" href="/">
          <span className="grid size-9 place-items-center rounded-xl bg-neutral-950 text-xs text-neutral-50">JW</span>
          Jan-Willem van Bremen
        </Link>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-neutral-600">
          {config.accounts.map(({ name, url }) => (
            <a className="transition hover:text-teal-700" {...getProps(url)} key={name} href={url}>
              {name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
