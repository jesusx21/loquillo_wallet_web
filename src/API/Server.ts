import { ErrorMessages, ErrorCodes } from './errors';
import { HTTPMethod } from './types';

export class HTTPError extends Error {
  readonly code: ErrorCodes;

  constructor(code: ErrorCodes = ErrorCodes.ServerError) {
    super(
      ErrorMessages[code] ?? ErrorMessages[ErrorCodes.ServerError]
    );

    this.name = 'HTTPError';
    this.code = code;
  }
}

export class Server {
  constructor(private serverURL: string) {}

  get(endpoint: string, query?: Record<string, unknown>) {
     const params = new URLSearchParams();

     for (const [key, value] of Object.entries(query ?? {})) {
       params.append(key, String(value));
     }

     const search = params.toString();
     const separator = endpoint.includes('?') ? '&' : '?';
     const url = search ? `${endpoint}${separator}${search}` : endpoint;

     return this.request(HTTPMethod.GET, url);
  }

  post(endpoint: string, payload?: object) {
    return this.request(HTTPMethod.POST, endpoint, payload);
  }

  private async request(method: HTTPMethod, endpoint: string, payload?: object) {
    const url = endpoint.startsWith('/')
      ? `${this.serverURL}/api/v1${endpoint}`
      : `${this.serverURL}/api/v1/${endpoint}`;

    try {
      const response = await fetch(
        url,
        {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: payload ? JSON.stringify(payload) : null
        }
      );

      const data =  await response.json();

      if (!response.ok) {
        const code = typeof data?.code === 'string' ? data.code : ErrorCodes.ServerError;

        throw new HTTPError(code);
      }

      return data;
    } catch (error: unknown) {
      if (error instanceof HTTPError) throw error;

      throw new HTTPError();
    }
  }
}
