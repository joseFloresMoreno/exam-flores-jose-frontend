export default function Footer() {
  return (
    <footer
      className="bg-blue-900 dark:bg-gray-950 text-white py-8 mt-auto border-t border-blue-800 dark:border-gray-800"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm text-blue-200 dark:text-gray-300">
          © 2025 LicitaSeguro &mdash; Información transparente sobre licitaciones públicas en Chile
        </p>
        <p className="text-xs text-blue-300 dark:text-gray-500 mt-1">
          Datos proporcionados por{' '}
          <strong className="text-blue-200 dark:text-gray-300">Mercado Público – ChileCompra</strong>
        </p>
      </div>
    </footer>
  );
}
