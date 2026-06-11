'use client';
import { useState } from 'react';
import Loader from '@/components/Loader';
import ErrorMessage from '@/components/ErrorMessage';
import { validateRut, formatRut } from '@/lib/validators';
import type { Empresa } from '@/lib/mercadopublico';

export default function ProveedoresPage() {
  const [rut, setRut] = useState('');
  const [rutError, setRutError] = useState('');

  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [empresas, setEmpresas] = useState<Empresa[] | null>(null);
  const [searchedRut, setSearchedRut] = useState('');

  const handleRutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRut(formatRut(e.target.value));
    setRutError('');
  };

  const validate = (): boolean => {
    if (!rut.trim()) {
      setRutError('El RUT es requerido.');
      return false;
    }
    const cleaned = rut.replace(/[.\-\s]/g, '');
    if (!/^\d{7,8}[0-9kK]$/.test(cleaned)) {
      setRutError('Formato de RUT inválido. Debe tener entre 7 y 8 dígitos más dígito verificador. Ejemplo: 77.653.382-3');
      return false;
    }
    if (!validateRut(rut)) {
      setRutError('El dígito verificador del RUT es incorrecto. Verifique el número ingresado.');
      return false;
    }
    return true;
  };

  const search = async () => {
    if (!validate()) return;
    setLoading(true);
    setApiError(null);
    setEmpresas(null);
    setSearchedRut(rut);

    try {
      const res = await fetch(`/api/proveedores?rut=${encodeURIComponent(rut)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Error al consultar.');
      setEmpresas(data.listaEmpresas ?? []);
    } catch (e: unknown) {
      setApiError(e instanceof Error ? e.message : 'No se pudo conectar con el servidor.');
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    'border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100';
  const inputNormal = 'border-gray-300 dark:border-gray-600';
  const inputError = 'border-red-500 dark:border-red-400 bg-red-50 dark:bg-red-900/20';

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-1">Buscar Proveedor</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8 text-sm">
        Ingresa el RUT de la empresa para consultar su información en Mercado Público.
      </p>

      <form
        onSubmit={(e) => { e.preventDefault(); search(); }}
        className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6 mb-8"
        aria-label="Formulario de búsqueda de proveedor por RUT"
        noValidate
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="rut" className="text-sm font-medium text-gray-700 dark:text-gray-300">
              RUT de la empresa <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <input
              id="rut"
              type="text"
              value={rut}
              onChange={handleRutChange}
              placeholder="77.653.382-3"
              maxLength={12}
              inputMode="text"
              autoComplete="off"
              spellCheck={false}
              className={`${inputBase} ${rutError ? inputError : inputNormal}`}
              aria-required="true"
              aria-describedby={rutError ? 'rut-error' : 'rut-hint'}
              aria-invalid={!!rutError}
              tabIndex={0}
            />
            {!rutError && (
              <p id="rut-hint" className="text-xs text-gray-400 dark:text-gray-500">
                Ingresa el RUT con puntos y guión. Ejemplo: 77.653.382-3
              </p>
            )}
            {rutError && (
              <p id="rut-error" role="alert" aria-live="assertive"
                className="text-xs text-red-600 dark:text-red-400 flex items-start gap-1">
                <span aria-hidden="true" className="mt-0.5">⚠</span>
                <span>{rutError}</span>
              </p>
            )}
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-700 dark:bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-800 dark:hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60 disabled:cursor-not-allowed transition"
              aria-label="Buscar proveedor por RUT"
              tabIndex={0}
            >
              {loading ? 'Buscando...' : 'Buscar'}
            </button>
            {(rut || empresas !== null) && (
              <button
                type="button"
                onClick={() => { setRut(''); setRutError(''); setEmpresas(null); setApiError(null); }}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 transition text-sm"
                aria-label="Limpiar formulario"
                tabIndex={0}
              >
                Limpiar
              </button>
            )}
          </div>
        </div>
      </form>

      {loading && <Loader label="Consultando proveedor en Mercado Público..." />}
      {apiError && <ErrorMessage message={apiError} retry={search} />}

      {!loading && !apiError && empresas !== null && (
        <section aria-live="polite" aria-label="Resultados de búsqueda de proveedor">
          {empresas.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-3xl mb-3" aria-hidden="true">🔍</p>
              <p className="text-gray-600 dark:text-gray-300 font-medium">
                No se encontró ningún proveedor con el RUT{' '}
                <span className="font-mono font-semibold text-gray-900 dark:text-gray-100">{searchedRut}</span>.
              </p>
              <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">
                Verifica que el RUT sea correcto e intenta de nuevo.
              </p>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Se encontró <strong>{empresas.length}</strong> resultado{empresas.length !== 1 ? 's' : ''} para el RUT{' '}
                <span className="font-mono">{searchedRut}</span>.
              </p>
              <ul className="space-y-3" role="list" aria-label="Lista de proveedores encontrados">
                {empresas.map((emp) => (
                  <li
                    key={emp.CodigoEmpresa}
                    className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-5"
                    aria-label={`Proveedor: ${emp.NombreEmpresa}`}
                  >
                    <dl className="flex flex-col gap-2">
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Empresa</dt>
                        <dd className="text-gray-900 dark:text-gray-100 font-semibold">{emp.NombreEmpresa}</dd>
                      </div>
                      <div className="pt-2 border-t border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Código</dt>
                        <dd className="text-gray-700 dark:text-gray-300 font-mono">{emp.CodigoEmpresa}</dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}
    </div>
  );
}
