'use client';
import { useEffect, useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Loader from '@/components/Loader';
import ErrorMessage from '@/components/ErrorMessage';
import type { LicitacionDetalle } from '@/lib/mercadopublico';

function formatDate(raw: string) {
  if (!raw) return '—';
  const d = new Date(raw);
  return isNaN(d.getTime())
    ? raw
    : d.toLocaleDateString('es-CL', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
      });
}

function formatCurrency(n: number) {
  return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(n);
}

const ESTADO_COLORS: Record<number, string> = {
  5:  'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  6:  'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  7:  'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300',
  8:  'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  15: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  16: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
};

export default function DetalleLicitacionPage() {
  const { codigo } = useParams<{ codigo: string }>();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [detalle, setDetalle] = useState<LicitacionDetalle | null>(null);

  const fetchDetalle = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/licitaciones/${encodeURIComponent(codigo)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Error al obtener el detalle.');
      if (!data.Listado || data.Listado.length === 0)
        throw new Error('No se encontró información para esta licitación.');
      setDetalle(data.Listado[0] as LicitacionDetalle);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Error desconocido.');
    } finally {
      setLoading(false);
    }
  }, [codigo]);

  useEffect(() => { fetchDetalle(); }, [fetchDetalle]);

  const estadoColor = detalle
    ? (ESTADO_COLORS[detalle.CodigoEstado] ?? 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300')
    : '';

  const cardClass = 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm';

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-1 text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded text-sm font-medium transition"
        aria-label="Volver al listado de licitaciones"
        tabIndex={0}
      >
        ← Volver al listado
      </button>

      {loading && <Loader label="Cargando detalle de la licitación..." />}
      {error && <ErrorMessage message={error} retry={fetchDetalle} />}

      {!loading && !error && detalle && (
        <article aria-labelledby="detalle-titulo">

          {/* Header */}
          <header className="mb-6">
            <div className="flex flex-wrap gap-2 items-center mb-3">
              <span className="text-xs font-mono bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 text-blue-800 dark:text-blue-300 px-2 py-1 rounded">
                {detalle.CodigoExterno}
              </span>
              <span className={`text-xs font-medium px-2 py-1 rounded ${estadoColor}`}>
                {detalle.Estado ?? `Estado ${detalle.CodigoEstado}`}
              </span>
            </div>
            <h1 id="detalle-titulo" className="text-2xl font-bold text-gray-900 dark:text-gray-100 leading-tight mb-2">
              {detalle.Nombre}
            </h1>
            {detalle.Descripcion && (
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{detalle.Descripcion}</p>
            )}
          </header>

          {/* Info cards */}
          <div className="grid sm:grid-cols-2 gap-4 mb-8">

            {/* Fechas */}
            <section aria-labelledby="fechas-heading" className={cardClass}>
              <h2 id="fechas-heading" className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
                Fechas
              </h2>
              <dl className="text-sm space-y-2">
                {detalle.FechaPublicacion && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-gray-500 dark:text-gray-400">Publicación</dt>
                    <dd className="font-medium text-gray-900 dark:text-gray-100">{formatDate(detalle.FechaPublicacion)}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-2 pt-2 border-t border-gray-100 dark:border-gray-700">
                  <dt className="text-gray-500 dark:text-gray-400">Cierre</dt>
                  <dd className="font-medium text-gray-900 dark:text-gray-100">{formatDate(detalle.FechaCierre)}</dd>
                </div>
              </dl>
            </section>

            {/* Comprador */}
            {detalle.Comprador && (
              <section aria-labelledby="comprador-heading" className={cardClass}>
                <h2 id="comprador-heading" className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">
                  Organismo Comprador
                </h2>
                <dl className="text-sm space-y-2">
                  <div>
                    <dt className="text-xs text-gray-500 dark:text-gray-400">Nombre</dt>
                    <dd className="font-semibold text-gray-900 dark:text-gray-100">{detalle.Comprador.NombreOrganismo}</dd>
                  </div>
                  <div className="pt-2 border-t border-gray-100 dark:border-gray-700">
                    <dt className="text-xs text-gray-500 dark:text-gray-400">Unidad</dt>
                    <dd className="text-gray-800 dark:text-gray-200">{detalle.Comprador.NombreUnidad}</dd>
                  </div>
                  <div className="pt-2 border-t border-gray-100 dark:border-gray-700 flex justify-between">
                    <div>
                      <dt className="text-xs text-gray-500 dark:text-gray-400">RUT</dt>
                      <dd className="font-mono text-gray-800 dark:text-gray-200">{detalle.Comprador.RutUnidad}</dd>
                    </div>
                    <div className="text-right">
                      <dt className="text-xs text-gray-500 dark:text-gray-400">Región</dt>
                      <dd className="text-gray-800 dark:text-gray-200 text-xs max-w-32 text-right">{detalle.Comprador.RegionUnidad}</dd>
                    </div>
                  </div>
                  {detalle.Comprador.DireccionUnidad && (
                    <div className="pt-2 border-t border-gray-100 dark:border-gray-700">
                      <dt className="text-xs text-gray-500 dark:text-gray-400">Dirección</dt>
                      <dd className="text-gray-700 dark:text-gray-300 text-xs">
                        {detalle.Comprador.DireccionUnidad}, {detalle.Comprador.ComunaUnidad}
                      </dd>
                    </div>
                  )}
                </dl>
              </section>
            )}
          </div>

          {/* Items table */}
          {detalle.Items?.Listado?.length > 0 && (
            <section aria-labelledby="items-heading">
              <h2 id="items-heading" className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3">
                Ítems de la licitación
                <span className="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">({detalle.Items.Cantidad})</span>
              </h2>
              <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <table className="w-full text-sm" aria-label="Tabla de ítems de la licitación">
                  <thead className="bg-gray-50 dark:bg-gray-800 text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-left w-8">#</th>
                      <th scope="col" className="px-4 py-3 text-left">Producto</th>
                      <th scope="col" className="px-4 py-3 text-left hidden md:table-cell">Categoría</th>
                      <th scope="col" className="px-4 py-3 text-right">Cantidad</th>
                      <th scope="col" className="px-4 py-3 text-right">Monto Unit.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700 bg-white dark:bg-gray-900">
                    {detalle.Items.Listado.map((item) => (
                      <tr key={item.Correlativo} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                        <td className="px-4 py-3 text-gray-400 dark:text-gray-500 tabular-nums">{item.Correlativo}</td>
                        <td className="px-4 py-3 text-gray-900 dark:text-gray-100">
                          <p className="font-medium">{item.NombreProducto}</p>
                          {item.Adjudicacion && (
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                              Adjudicado: {item.Adjudicacion.NombreProveedor}
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-3 text-gray-500 dark:text-gray-400 text-xs hidden md:table-cell">{item.Categoria}</td>
                        <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-100 tabular-nums">
                          {item.Cantidad} <span className="text-gray-400 dark:text-gray-500 text-xs">{item.UnidadMedida}</span>
                        </td>
                        <td className="px-4 py-3 text-right font-medium text-gray-900 dark:text-gray-100 tabular-nums">
                          {item.Adjudicacion ? formatCurrency(item.Adjudicacion.MontoUnitario) : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </article>
      )}
    </div>
  );
}
