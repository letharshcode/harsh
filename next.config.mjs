const isGitHubPages = process.env.GITHUB_PAGES === 'true'

const basePath = isGitHubPages ? '/harsh' : ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
}

export default nextConfig
