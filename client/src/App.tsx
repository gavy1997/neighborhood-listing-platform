const [error, setError] = useState<string | null>(null);
const [isLoading, setIsLoading] = useState<boolean>(true);

const fetchProperties = async () => {
  setIsLoading(true);
  setError(null);
  try {
    const baseUrl = import.meta.env.VITE_API_BASE_URL ?? '';
    const res = await fetch(`${baseUrl}/properties`);
    if (!res.ok) {
      throw new Error(`Server responded with status ${res.status}`);
    }
    const data = await res.json();
    setProperties(data);
  } catch {
    setError(
      'Unable to load property listings right now. Our database may be temporarily offline.'
    );
  } finally {
    setIsLoading(false);
  }
};

return (
  <div className="min-h-screen">
    {/* Header / SearchFilters */}
    <main id="main-content" className="mx-auto max-w-7xl px-4">
      {error && (
        <div
          role="alert"
          aria-live="assertive"
          className="my-6 rounded-lg border border-red-300 bg-red-50 p-4 text-red-900"
        >
          <h3 className="font-bold">Service Temporarily Unavailable</h3>
          <p className="mt-1 text-sm">{error}</p>
          <button
            type="button"
            onClick={fetchProperties}
            className="mt-3 rounded-md bg-red-800 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:outline-none"
          >
            Retry Connection
          </button>
        </div>
      )}

      {/* Your existing listings / loading / empty UI goes here */}
    </main>
  </div>
);
