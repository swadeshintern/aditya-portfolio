const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  ...(process.env.EXPORT ? { output: "export" } : {}),
  basePath: base,
  assetPrefix: base || undefined,
  images: { unoptimized: true },
  trailingSlash: true,
};
