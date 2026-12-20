import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

const menuDef = [
  ['/#about', 'About me'],
  ['/#experiences', 'Experiences'],
  ['/cv', 'CV'],
  ['/#contact', 'Contact'],
];

function MenuList({ className = '' }: { className?: string }) {
  const shownProjects = useSearchParams().get('shownProjects');

  return (
    <ul className={`${className} flex font-medium`}>
      {menuDef.map(([href, text]) => (
        <li key={href}>
          <Link
            href={{
              pathname: href.split('#')[0], // Add pathname if it is not a hash
              ...(shownProjects && { query: { shownProjects } }),
              hash: href.split('#')[1], // Add hash if it exists
            }}
            className="block w-full rounded-xl px-4 py-3 text-center text-neutral-300 transition hover:bg-neutral-50/10 hover:text-neutral-50"
          >
            <span className="shadow-2xl">{text}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default MenuList;
