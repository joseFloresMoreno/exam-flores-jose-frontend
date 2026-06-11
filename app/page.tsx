import Link from 'next/link';

const MODULES = [
  {
    href: '/licitaciones',
    icon: '📋',
    title: 'Licitaciones',
    desc: 'Consulta y filtra el listado de licitaciones públicas por fecha y estado.',
    color: 'from-blue-600 to-blue-800',
  },
  {
    href: '/proveedores',
    icon: '🏢',
    title: 'Proveedores',
    desc: 'Busca proveedores inscritos en Mercado Público ingresando su RUT.',
    color: 'from-teal-600 to-teal-800',
  },
];

const FEATURES = [
  { icon: '🔍', title: 'Búsqueda avanzada', desc: 'Filtra licitaciones por fecha y estado de manera rápida.' },
  { icon: '📄', title: 'Detalle completo',  desc: 'Accede a toda la información de cada licitación, ítems y montos.' },
  { icon: '✅', title: 'Datos oficiales',   desc: 'Información directa desde la API oficial de Mercado Público.' },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="bg-gradient-to-br from-blue-900 to-blue-700 dark:from-gray-950 dark:to-blue-950 text-white py-20 px-4"
        aria-labelledby="hero-heading"
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-yellow-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Chile · Compras Públicas
          </p>
          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4"
          >
            Información transparente<br />sobre licitaciones públicas
          </h1>
          <p className="text-blue-200 dark:text-gray-300 text-lg max-w-xl mx-auto mb-8">
            LicitaSeguro facilita el acceso a datos de Mercado Público para ciudadanos,
            empresas y proveedores del Estado chileno.
          </p>
        </div>
      </section>

      {/* Modules */}
      <section className="py-16 px-4" aria-labelledby="modulos-heading">
        <div className="max-w-5xl mx-auto">
          <h2
            id="modulos-heading"
            className="text-2xl font-bold text-center text-gray-800 dark:text-gray-100 mb-10"
          >
            Módulos disponibles
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {MODULES.map(({ href, icon, title, desc, color }) => (
              <Link
                key={href}
                href={href}
                className={`bg-gradient-to-br ${color} text-white rounded-xl p-6 shadow-md hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-400 dark:focus:ring-blue-500 transition group`}
                aria-label={`Ir al módulo de ${title}`}
                tabIndex={0}
              >
                <div className="text-4xl mb-3" aria-hidden="true">{icon}</div>
                <h3 className="text-xl font-bold mb-1 group-hover:underline">{title}</h3>
                <p className="text-white/80 text-sm">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-14 px-4"
        aria-labelledby="caracteristicas-heading"
      >
        <div className="max-w-5xl mx-auto">
          <h2
            id="caracteristicas-heading"
            className="text-2xl font-bold text-center text-gray-800 dark:text-gray-100 mb-10"
          >
            ¿Por qué LicitaSeguro?
          </h2>
          <ul className="grid sm:grid-cols-3 gap-6" role="list">
            {FEATURES.map(({ icon, title, desc }) => (
              <li key={title} className="text-center p-4">
                <div className="text-4xl mb-3" aria-hidden="true">{icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">{title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About */}
      <section
        className="bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 py-12 px-4"
        aria-labelledby="nosotros-heading"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 id="nosotros-heading" className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3">
            ¿Qué es LicitaSeguro?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Somos una compañía dedicada a facilitar información transparente y accesible sobre
            licitaciones públicas en Chile. Todos nuestros datos provienen directamente de la plataforma
            oficial de <strong className="text-gray-800 dark:text-gray-200">Mercado Público – ChileCompra</strong>,
            garantizando información actualizada y confiable para ciudadanos, proveedores y organismos del Estado.
          </p>
        </div>
      </section>
    </>
  );
}
