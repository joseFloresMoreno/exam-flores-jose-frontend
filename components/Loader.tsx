export default function Loader({ label = 'Cargando...' }: { label?: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 gap-4"
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div
        className="w-12 h-12 border-4 border-blue-200 dark:border-blue-900 border-t-blue-700 dark:border-t-blue-400 rounded-full animate-spin"
        aria-hidden="true"
      />
      <p className="text-blue-700 dark:text-blue-400 font-medium">{label}</p>
    </div>
  );
}
