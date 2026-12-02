const configuredApiBase = process.env.NEXT_PUBLIC_API_BASE_URL;

if (process.env.NODE_ENV === "production" && !configuredApiBase) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL must be set for production builds");
}

export const API_BASE = (configuredApiBase || "http://localhost:4000").replace(
  /\/+$/,
  "",
);
