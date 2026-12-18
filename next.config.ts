import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  experimental: {
    cpus: 2,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/mold-removal", destination: "/services", permanent: true },
      { source: "/mold-remediation", destination: "/services/mold-remediation", permanent: true },
      { source: "/mold-inspection", destination: "/services/mold-inspection", permanent: true },
      { source: "/mold-testing", destination: "/services/mold-testing", permanent: true },
      { source: "/black-mold-removal", destination: "/services/black-mold-removal", permanent: true },
      { source: "/basement-mold-removal", destination: "/services/basement-mold-removal", permanent: true },
      { source: "/attic-mold-removal", destination: "/services/attic-mold-removal", permanent: true },
      { source: "/bathroom-mold-removal", destination: "/services/bathroom-mold-removal", permanent: true },
      { source: "/commercial-mold-remediation", destination: "/services/commercial-mold-remediation", permanent: true },
      { source: "/water-damage-mold-remediation", destination: "/services/water-damage-mold-remediation", permanent: true },
      { source: "/service-areas", destination: "/locations", permanent: true },
      { source: "/service-areas/upland", destination: "/locations/upland", permanent: true },
      { source: "/service-areas/ontario", destination: "/locations/ontario", permanent: true },
      { source: "/service-areas/fontana", destination: "/locations/fontana", permanent: true },
      { source: "/service-areas/chino", destination: "/locations/chino", permanent: true },
      { source: "/service-areas/chino-hills", destination: "/locations/chino-hills", permanent: true },
    ];
  },
};

export default nextConfig;
