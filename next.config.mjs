/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
          {
            protocol: 'https',
            hostname: 'cdn.pixabay.com',
            port: '',
            pathname: '/photo/**'
          }
        ]
    },
    webpack: (config) => {
        config.resolve.alias.canvas = false;
        return config;
    }
};

export default nextConfig;
