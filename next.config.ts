import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "pkn1efk9y8.ufs.sh",
                pathname: "/f/*",
            },
        ],
    },
};

export default nextConfig;
