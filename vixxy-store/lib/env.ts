export const env = {
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3003/api",
  socketUrl: process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3003",
  adminUrl: process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001",
};

export const API_BASE = env.apiUrl;
export const SOCKET_URL = env.socketUrl;
