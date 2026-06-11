interface Props {
  total: number;
  page: number;
  perPage: number;
  onChange: (page: number) => void;
}

export default function Pagination({ total, page, perPage, onChange }: Props) {
  const totalPages = Math.ceil(total / perPage);
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const btnBase =
    'px-3 py-1.5 rounded border text-sm transition focus:outline-none focus:ring-2 focus:ring-blue-500';
  const btnIdle =
    'border-blue-300 dark:border-gray-600 text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-800';
  const btnActive =
    'bg-blue-700 dark:bg-blue-600 text-white border-blue-700 dark:border-blue-600 font-semibold';
  const btnDisabled = 'disabled:opacity-40 disabled:cursor-not-allowed';

  return (
    <nav aria-label="Paginación de resultados" className="flex justify-center gap-2 mt-8 flex-wrap">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Ir a la página anterior"
        tabIndex={0}
        className={`${btnBase} ${btnIdle} ${btnDisabled}`}
      >
        ‹ Anterior
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          aria-label={`Ir a la página ${p}`}
          aria-current={p === page ? 'page' : undefined}
          tabIndex={0}
          className={`${btnBase} ${p === page ? btnActive : btnIdle}`}
        >
          {p}
        </button>
      ))}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Ir a la página siguiente"
        tabIndex={0}
        className={`${btnBase} ${btnIdle} ${btnDisabled}`}
      >
        Siguiente ›
      </button>
    </nav>
  );
}
