export const siteConfig = {
  // TODO: Replace this with the production domain before publishing.
  url: 'https://example.com',
  name: 'Odie 的博客',
  author: 'Odie',
  description: '一个记录技术、生活和长期思考的个人博客。',
  defaultImage: '/images/hero/cover.svg',
  locale: 'zh_CN',
};

export const createSiteUrl = (path = '/') => new URL(path, siteConfig.url).toString();
