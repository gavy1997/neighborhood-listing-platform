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
