import type { NextConfig } from "next";

// A static site: `next build` writes plain files to out/, which Caddy serves.
// Anything that needs a server at request time fails the build.
const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
