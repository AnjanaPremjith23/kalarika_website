/** Static export: the built site is plain files in /out, so it can be dropped on Netlify or deployed to Vercel. */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
