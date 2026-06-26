import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const localIPs = Object.values(os.networkInterfaces())
  .flat()
  .filter(d => (d?.family === 'IPv4' || d?.family === 4) && !d?.internal)
  .map(d => d?.address)
  .filter(Boolean);

const allowedDevOrigins = [
  ...localIPs,
  ...localIPs.map(ip => `${ip}:3000`),
  "localhost:3000",
  "0.0.0.0:3000"
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins,
  turbopack: {
    root: path.join(__dirname, './'),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      },
      {
        protocol: "https",
        hostname: "ebila.ai"
      },
      {
        protocol: "https",
        hostname: "*.ebila.ai"
      }
    ]
  }
};

export default nextConfig;

