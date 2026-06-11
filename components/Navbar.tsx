'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/licitaciones', label: 'Licitaciones' },
  { href: '/proveedores', label: 'Proveedores' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="bg-blue-900 dark:bg-gray-950 text-white shadow-md border-b border-blue-800 dark:border-gray-800"
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded px-1"
            aria-label="LicitaSeguro – Ir a inicio"
          >
            <span aria-hidden="true">⚖️</span>
            <span>LicitaSeguro</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            <ul className="flex gap-1" role="list">
              {LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`px-3 py-2 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm font-medium ${
                      pathname === href
                        ? 'bg-blue-700 dark:bg-gray-700 text-yellow-400 font-semibold'
                        : 'hover:bg-blue-800 dark:hover:bg-gray-800 hover:text-yellow-300'
                    }`}
                    aria-current={pathname === href ? 'page' : undefined}
                    tabIndex={0}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="ml-2 pl-2 border-l border-blue-700 dark:border-gray-700">
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile: toggle + menu button */}
          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <button
              className="p-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              tabIndex={0}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-nav" className="md:hidden bg-blue-950 dark:bg-gray-900 px-4 pb-4 border-t border-blue-800 dark:border-gray-800">
          <ul role="list" className="flex flex-col gap-1 pt-2">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`block px-3 py-2 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm ${
                    pathname === href
                      ? 'bg-blue-700 dark:bg-gray-700 text-yellow-400 font-semibold'
                      : 'hover:bg-blue-800 dark:hover:bg-gray-800'
                  }`}
                  aria-current={pathname === href ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
