
const isGithubPages = process.env.GITHUB_PAGES === 'true'

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,

  basePath: isGithubPages ? '/harsh' : '',

  images: {
    unoptimized: true,
  },
}

export default nextConfig
