'use client';
import { useState, useCallback, useEffect } from 'react';
import LicitacionCard from '@/components/LicitacionCard';
import Loader from '@/components/Loader';
import ErrorMessage from '@/components/ErrorMessage';
import Pagination from '@/components/Pagination';
import { dateToApiFormat } from '@/lib/validators';
import type { LicitacionListado } from '@/lib/mercadopublico';

const ESTADOS = [
  { value: 'adjudicada', label: 'Adjudicada' },
  { value: 'cerrada',    label: 'Cerrada' },
  { value: 'desierta',   label: 'Desierta' },
  { value: 'publicada',  label: 'Publicada' },
  { value: 'revocada',   label: 'Revocada' },
  { value: 'suspendida', label: 'Suspendida' },
];

const PER_PAGE = 10;
const STORAGE_KEY = 'licitaciones-last-search';

function todayString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function LicitacionesPage() {
  const [fecha, setFecha] = useState(todayString);
  const [estado, setEstado] = useState('adjudicada');
  const [errors, setErrors] = useState<{ fecha?: string; estado?: string }>({});

  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [results, setResults] = useState<LicitacionListado[] | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const { fecha: f, estado: e, results: r, page: p } = JSON.parse(saved);
      setFecha(f);
      setEstado(e);
      setResults(r);
      setPage(p ?? 1);
    } catch {}
  }, []);

  const validate = () => {
    const e: { fecha?: string; estado?: string } = {};
    if (!fecha) e.fecha = 'La fecha es requerida.';
    if (!estado) e.estado = 'Seleccione un estado.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const search = useCallback(async () => {
    if (!validate()) return;
    setLoading(true);
    setApiError(null);
    setResults(null);
    setPage(1);

    try {
      const apiDate = dateToApiFormat(fecha);
      const res = await fetch(`/api/licitaciones?fecha=${apiDate}&estado=${encodeURIComponent(estado)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Error al conectar con el servidor.');
      const listado: LicitacionListado[] = data.Listado ?? [];
      setResults(listado);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ fecha, estado, results: listado, page: 1 }));
    } catch (e: unknown) {
      setApiError(e instanceof Error ? e.message : 'No se pudo conectar con el servidor.');
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fecha, estado]);

  const paginated = results ? results.slice((page - 1) * PER_PAGE, page * PER_PAGE) : [];

  const inputBase =
    'border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100';
  const inputNormal = 'border-gray-300 dark:border-gray-600';
  const inputError = 'border-red-500 dark:border-red-400 bg-red-50 dark:bg-red-900/20';

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-1">Licitaciones Públicas</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8 text-sm">
        Filtra el listado de licitaciones de Mercado Público por fecha y estado.
      </p>

      {/* Filter form */}
      <form
        onSubmit={(e) => { e.preventDefault(); search(); }}
        className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 mb-8"
        aria-label="Formulario de filtro de licitaciones"
        noValidate
      >
        <fieldset>
          <legend className="text-base font-semibold text-gray-800 dark:text-gray-100 mb-4">
            Filtros de búsqueda
          </legend>
          <div className="grid sm:grid-cols-3 gap-4 items-end">

            {/* Fecha */}
            <div className="flex flex-col gap-1">
              <label htmlFor="fecha" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Fecha <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <input
                id="fecha"
                type="date"
                value={fecha}
                onChange={(e) => { setFecha(e.target.value); setErrors((p) => ({ ...p, fecha: undefined })); }}
                className={`${inputBase} ${errors.fecha ? inputError : inputNormal}`}
                aria-required="true"
                aria-describedby={errors.fecha ? 'fecha-error' : undefined}
                aria-invalid={!!errors.fecha}
                tabIndex={0}
              />
              {errors.fecha && (
                <p id="fecha-error" role="alert" className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                  <span aria-hidden="true">⚠</span> {errors.fecha}
                </p>
              )}
            </div>

            {/* Estado */}
            <div className="flex flex-col gap-1">
              <label htmlFor="estado" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Estado <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <select
                id="estado"
                value={estado}
                onChange={(e) => { setEstado(e.target.value); setErrors((p) => ({ ...p, estado: undefined })); }}
                className={`${inputBase} ${errors.estado ? inputError : inputNormal}`}
                aria-required="true"
                aria-describedby={errors.estado ? 'estado-error' : undefined}
                aria-invalid={!!errors.estado}
                tabIndex={0}
              >
                {ESTADOS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
              {errors.estado && (
                <p id="estado-error" role="alert" className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                  <span aria-hidden="true">⚠</span> {errors.estado}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="h-10 px-6 bg-blue-700 dark:bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-800 dark:hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60 disabled:cursor-not-allowed transition"
              aria-label="Buscar licitaciones"
              tabIndex={0}
            >
              {loading ? 'Buscando...' : 'Buscar'}
            </button>
          </div>
        </fieldset>
      </form>

      {loading && <Loader label="Consultando licitaciones en Mercado Público..." />}
      {apiError && <ErrorMessage message={apiError} retry={search} />}

      {!loading && !apiError && results !== null && (
        <section aria-label="Resultados de licitaciones">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4" aria-live="polite" aria-atomic="true">
            {results.length === 0
              ? 'No se encontraron licitaciones para los filtros seleccionados.'
              : `Se encontraron ${results.length} licitación${results.length !== 1 ? 'es' : ''}.${
                  results.length > PER_PAGE
                    ? ` Mostrando página ${page} de ${Math.ceil(results.length / PER_PAGE)}.`
                    : ''
                }`}
          </p>

          {results.length > 0 && (
            <>
              <div
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
                aria-label={`Listado de licitaciones página ${page}`}
              >
                {paginated.map((lic) => (
                  <LicitacionCard key={lic.CodigoExterno} licitacion={lic} />
                ))}
              </div>

              {results.length > PER_PAGE && (
                <Pagination
                  total={results.length}
                  page={page}
                  perPage={PER_PAGE}
                  onChange={(p) => {
                    setPage(p);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    try {
                      const saved = sessionStorage.getItem(STORAGE_KEY);
                      if (saved) sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ...JSON.parse(saved), page: p }));
                    } catch {}
                  }}
                />
              )}
            </>
          )}
        </section>
      )}
    </div>
  );
}
