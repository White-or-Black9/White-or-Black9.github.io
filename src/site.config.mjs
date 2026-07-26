const siteUrl = process.env.SITE_URL || 'https://blog.202522080419.workers.dev';

export const siteConfig = {
  // Set SITE_URL in deployment when using a custom domain.
  url: siteUrl,
  name: 'Odie 的博客',
  author: 'Odie',
  description: '一个记录技术、生活和长期思考的个人博客。',
  defaultImage: '/images/hero/cover.svg',
  locale: 'zh_CN',
};

export const createSiteUrl = (path = '/') => new URL(path, siteConfig.url).toString();
