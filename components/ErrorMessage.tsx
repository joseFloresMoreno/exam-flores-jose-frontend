interface Props {
  message: string;
  retry?: () => void;
}

export default function ErrorMessage({ message, retry }: Props) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="flex flex-col items-center gap-4 py-12 text-center"
    >
      <span className="text-5xl" aria-hidden="true">⚠️</span>
      <p className="text-red-600 dark:text-red-400 font-semibold text-lg max-w-md">{message}</p>
      {retry && (
        <button
          onClick={retry}
          className="px-5 py-2 bg-blue-700 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-800 dark:hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition font-medium"
          tabIndex={0}
        >
          Reintentar
        </button>
      )}
    </div>
  );
}
