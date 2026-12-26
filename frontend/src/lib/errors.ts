/**
 * Read the server's message from a rejected API call.
 * The axios interceptor rejects with { message, status, data }, not an AxiosError.
 * `detail` is only used when it is text; validation errors send a list.
 */
export const getErrorMessage = (error: unknown, fallback: string): string => {
  const detail = (error as { data?: { detail?: unknown } } | null)?.data?.detail
  return typeof detail === 'string' && detail ? detail : fallback
}
