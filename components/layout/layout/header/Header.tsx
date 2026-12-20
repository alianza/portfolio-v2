'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { disableScroll, enableScroll } from '@/lib/utils';
import { useNetlifyIdentityRedirect } from '@/lib/customHooks';
import MenuList from '@/components/layout/layout/header/MenuList';

export default function Header({}) {
  useNetlifyIdentityRedirect();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      disableScroll();
    } else {
      enableScroll();
    }
  }, [menuOpen]);

  const toggleMenu = () => setMenuOpen((wasOpen) => !wasOpen);
  const mobileMenu =
    menuOpen && typeof document !== 'undefined'
      ? createPortal(
          <nav
            className="fixed inset-0 z-[200] grid h-[100dvh] w-screen place-items-center overflow-hidden bg-neutral-950/90 backdrop-blur-xl p-0 xs:hidden"
            aria-label="Mobile navigation"
            onClick={toggleMenu}
          >
            <Suspense fallback={<div className="text-neutral-50">Loading...</div>}>
              <MenuList className="mx-auto flex w-full max-w-sm flex-col items-center justify-center gap-2 text-center text-2xl" />
            </Suspense>
          </nav>,
          document.body,
        )
      : null;

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-2xl border border-neutral-50/10 bg-neutral-950/85 px-3 text-neutral-50 shadow-[0_12px_40px_rgba(23,23,23,0.18)] backdrop-blur-xl sm:px-4">
        <Link href="/" className="flex items-center gap-2.5 whitespace-nowrap font-semibold">
          <span className="grid size-9 place-items-center rounded-xl bg-teal-500 text-sm text-neutral-50">JW</span>
          <span className="hidden name:inline nameFull:hidden">J.W. van Bremen</span>
          <span className="hidden nameFull:inline">Jan-Willem van Bremen</span>
        </Link>

        <button
          className="grid size-10 place-items-center rounded-xl text-neutral-200 transition hover:bg-neutral-50/10 xs:hidden"
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

      <nav className="hidden xs:block">
        <Suspense fallback={<div>Loading...</div>}>
          <MenuList />
        </Suspense>
      </nav>
      </div>
    </header>
    {mobileMenu}
    </>
  );
}
