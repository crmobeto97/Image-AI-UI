const environment: string = process.env.NEXT_PUBLIC_ENVIRONMENT || "prod";
const apiUrl: string = process.env.NEXT_PUBLIC_API_URL || "";

const backends: Record<string, string> = {
  local: "http://localhost:8000/",
  kubernetes: "http://backend-service:8000/",
  dev: "http://54.197.75.153:8000/",
  prod: apiUrl || "http://127.0.0.1:8000/",
};

const withTrailingSlash = (url: string) => (url.endsWith("/") ? url : `${url}/`);

export const Backend: string = withTrailingSlash(backends[environment] ?? backends.local);
