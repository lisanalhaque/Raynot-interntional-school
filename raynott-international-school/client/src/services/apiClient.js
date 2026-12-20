const configuredApiUrl = (import.meta.env.VITE_API_BASE_URL || '').trim();
const productionApiUrl = 'https://raynot-interntional-school.onrender.com/api/v1';
const API_BASE_URL = (configuredApiUrl || (
  import.meta.env.PROD ? productionApiUrl : 'http://localhost:5000/api/v1'
)).replace(/\/$/, '');

export const isLiveApiConfigured = () => Boolean(API_BASE_URL);

export class ApiError extends Error {
  constructor(message, statusCode = 500, fieldErrors = null) {
    super(message);
    this.statusCode = statusCode;
    this.fieldErrors = fieldErrors;
  }
}

export const apiRequest = async (
  endpoint,
  { method = 'GET', body = null, token = '', timeoutMs = 12000, responseType = 'json' } = {}
) => {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const headers = isFormData ? {} : { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method,
      headers,
      body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
      signal: controller.signal,
    });

    if (responseType === 'blob') {
      if (!response.ok) {
        const errPayload = await response.json().catch(() => ({}));
        throw new ApiError(
          errPayload.message || 'Unable to download file.',
          response.status
        );
      }
      return response.blob();
    }

    const payload = await response.json().catch(() => ({}));

    if (!response.ok || payload.success === false) {
      throw new ApiError(
        payload.message || 'Unable to process your request right now.',
        response.status,
        payload.data?.errors || null
      );
    }

    return payload;
  } catch (err) {
    if (err instanceof ApiError) {
      throw err;
    }
    if (err?.name === 'AbortError') {
      throw new ApiError('Request timed out. Please check your connection and try again.', 408);
    }
    throw new ApiError('Network error while connecting to the school server.', 503);
  } finally {
    window.clearTimeout(timeoutId);
  }
};
