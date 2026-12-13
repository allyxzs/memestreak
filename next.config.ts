import type { NextConfig } from "next";
// The regular build targets a Node host (npm start / Vercel). Setting
// STATIC_EXPORT=1 (as the GitHub Pages workflow does) produces a static
// export under the repository subpath instead.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const config: NextConfig = {
  poweredByHeader: false,
  ...(process.env.STATIC_EXPORT
    ? { output: "export" as const, basePath, trailingSlash: true }
    : {}),
};
export default config;
