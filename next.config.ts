import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  cacheLife: {
    custom: {
      stale: undefined,
      revalidate: 5,
      expire: 20,
    },
  },
}

export default nextConfig
