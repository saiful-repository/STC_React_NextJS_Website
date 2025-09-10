// Utility functions for API request handling

export const isAbortError = (error: unknown): boolean => {
  return error instanceof Error && (
    error.name === 'AbortError' || 
    error.message.includes('aborted') ||
    error.message.includes('signal')
  );
};

export const handleApiError = (error: unknown): string => {
  if (isAbortError(error)) {
    return 'Request was cancelled. Please try again.';
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An unexpected error occurred. Please try again.';
};

export const createAbortController = (timeoutMs: number = 10000) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeoutMs);
  
  return {
    controller,
    clearTimeout: () => clearTimeout(timeoutId),
  };
};

// Debug utility for development
export const logApiRequest = (endpoint: string, params?: Record<string, string>) => {
  if (process.env.NODE_ENV === 'development') {
    // console.log(`API Request: ${endpoint}`, params || '');
  }
};

export const logApiResponse = (endpoint: string, success: boolean, data?: any) => {
  if (process.env.NODE_ENV === 'development') {
    // console.log(`API Response: ${endpoint}`, { success, data });
  }
};
