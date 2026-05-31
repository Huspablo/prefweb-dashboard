const FETCH_TIMEOUT_MS = 8000;

/**
 * Extracts the application name from a PrefWeb URL.
 * e.g. "https://www.prefweb.com/Regicarp/PrefWeb/" → "Regicarp"
 */
export function aplicacionFromUrl(url) {
  return url.split('/')[3];
}

/**
 * fetch() with an 8-second AbortController timeout.
 * Throws on network error, timeout, or HTTP error (caller decides on status).
 */
export async function fetchWithTimeout(url, timeoutMs = FETCH_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    return response;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error(`Timeout after ${timeoutMs / 1000}s`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}
