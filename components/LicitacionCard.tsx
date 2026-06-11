import Link from 'next/link';
import type { LicitacionListado } from '@/lib/mercadopublico';

const ESTADO_LABELS: Record<number, { label: string; color: string }> = {
  5:  { label: 'Publicada',   color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300' },
  6:  { label: 'Cerrada',     color: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300' },
  7:  { label: 'Desierta',    color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300' },
  8:  { label: 'Adjudicada',  color: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300' },
  15: { label: 'Revocada',    color: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300' },
  16: { label: 'Suspendida',  color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300' },
};

function formatDate(raw: string) {
  if (!raw) return '—';
  const d = new Date(raw);
  return isNaN(d.getTime())
    ? raw
    : d.toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export default function LicitacionCard({ licitacion }: { licitacion: LicitacionListado }) {
  const estado =
    ESTADO_LABELS[licitacion.CodigoEstado] ??
    { label: `Estado ${licitacion.CodigoEstado}`, color: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300' };

  return (
    <article
      className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md dark:hover:shadow-gray-900 transition p-4 flex flex-col gap-3"
      aria-label={`Licitación: ${licitacion.Nombre}`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 leading-snug line-clamp-2 flex-1">
          {licitacion.Nombre || '(Sin nombre)'}
        </h3>
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 ${estado.color}`}
          aria-label={`Estado: ${estado.label}`}
        >
          {estado.label}
        </span>
      </div>

      <dl className="text-xs grid grid-cols-2 gap-1">
        <div>
          <dt className="font-medium text-gray-500 dark:text-gray-400">Código</dt>
          <dd className="font-mono text-gray-800 dark:text-gray-200">{licitacion.CodigoExterno}</dd>
        </div>
        <div>
          <dt className="font-medium text-gray-500 dark:text-gray-400">Cierre</dt>
          <dd className="text-gray-700 dark:text-gray-300">{formatDate(licitacion.FechaCierre)}</dd>
        </div>
      </dl>

      <Link
        href={`/licitaciones/${encodeURIComponent(licitacion.CodigoExterno)}`}
        className="mt-auto self-end text-sm text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
        aria-label={`Ver detalle de licitación ${licitacion.CodigoExterno}: ${licitacion.Nombre}`}
        tabIndex={0}
      >
        Ver detalle →
      </Link>
    </article>
  );
}
