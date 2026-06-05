# Blog

一个基于 Astro 的个人博客，用来存放文章、图片、视频和生活记录。

## 本地开发

```bash
npm install
npm run dev
```

如果默认 npm 源因为 VPN 或代理卡住，可以临时使用国内镜像源：

```bash
npm install --registry=https://registry.npmmirror.com
```

打开终端提示的本地地址即可预览。

## 写文章

文章放在：

```text
src/content/posts/
```

建议新文章文件名使用稳定的英文或日期 slug，例如：

```text
src/content/posts/2026-05-20-new-post.md
```

这样生成的 URL 更短，也更适合搜索引擎、RSS 和社交分享。已有文章路径不需要强制迁移，避免破坏旧链接。

新文章可以复制已有 Markdown 文件，再修改 frontmatter：

```md
---
title: "文章标题"
date: "2026-05-07"
summary: "文章摘要"
tags: ["生活", "思考"]
draft: false
---
```

## 图片和视频

图片放在：

```text
public/images/2026/
```

视频放在：

```text
public/videos/2026/
```

文章里引用图片：

```md
![照片说明](/images/2026/example.jpg)
```

文章里引用视频：

```html
<video controls src="/videos/2026/example.mp4"></video>
```

## 照片墙

照片墙页面读取：

```text
src/data/photos.ts
```

新增照片时，先把图片放到 `public/images/` 下，再在 `photos` 数组里加一项：

```ts
{
  src: '/images/hero/p.jpg',
  title: '日常照片',
  date: '2026-05-07',
  group: 'Hero',
}
```

## 一些想法

每条想法是一个独立 Markdown 文件，放在：

```text
src/content/thoughts/
```

新增想法时，新建一个 `.md` 文件，例如：

```text
src/content/thoughts/2026-05-20-new-thought.md
```

文件内容：

```md
---
title: "新的想法"
date: "2026-05-20"
summary: "首页显示的一句话摘要。"
tags: ["生活"]
draft: false
---

这里写完整内容。

可以正常使用 Markdown 分段。
```

## 构建

```bash
npm run build
```

构建结果会输出到 `dist/`，Cloudflare Pages 的输出目录也填 `dist`。

## Cloudflare Pages 部署

- 构建命令：`npm run build`
- 输出目录：`dist`
- Node 版本：建议使用当前 LTS 版本
- 环境变量：`ASTRO_TELEMETRY_DISABLED=1`

如果绑定自己的域名，记得把 `src/site.config.mjs` 里的 `url` 和 `public/robots.txt` 里的 Sitemap 地址改成真实网址。

## SEO 和订阅

- `src/site.config.mjs` 集中管理站点名称、作者、默认描述、默认分享图和站点域名。
- `/rss.xml` 会输出文章和想法，`draft: true` 的内容不会进入订阅。
- `/sitemap-index.xml` 由 Astro sitemap 集成在构建时生成。
- 正式域名未确定前，`https://example.com` 只是占位值。
