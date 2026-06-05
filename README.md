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

如果绑定自己的域名，记得在部署平台设置 `SITE_URL` 环境变量。

## Cloudflare Pages 上线

这个项目适合直接部署到 Cloudflare Pages。

1. 把代码推到 GitHub。
2. Cloudflare Dashboard 里进入 `Workers & Pages`，创建 Pages 项目。
3. 连接 GitHub 仓库 `White-or-Black9/blog`。
4. 构建配置填写：

```text
Framework preset: Astro
Build command: npm run build
Build output directory: dist
Root directory: /
```

5. 环境变量填写：

```text
ASTRO_TELEMETRY_DISABLED=1
SITE_URL=https://你的项目名.pages.dev
```

第一次部署完成后，Cloudflare 会给一个 `*.pages.dev` 地址。把这个地址填回 `SITE_URL` 后重新部署一次，canonical、RSS、sitemap 和 robots 就会全部使用正确地址。

## 学校服务器临时部署

如果要继续使用学校服务器临时端口部署，可以先临时设置环境变量：

```bash
SITE_URL=http://61.157.181.36:8000 npm run build
```

部署到服务器：

```bash
npm run deploy:school
```

在服务器后台启动静态文件服务：

```bash
npm run serve:school
```

停止服务器上的临时服务：

```bash
npm run stop:school
```

这个方案不需要 sudo，但要求学校服务器允许外部访问 `8000` 端口。服务文件放在服务器的 `~/blog/`，日志在 `~/blog/server.log`。

## SEO 和订阅

- `src/site.config.mjs` 集中管理站点名称、作者、默认描述、默认分享图和站点域名。
- `/rss.xml` 会输出文章和想法，`draft: true` 的内容不会进入订阅。
- `/sitemap-index.xml` 由 Astro sitemap 集成在构建时生成。
- `SITE_URL` 控制 canonical、RSS、sitemap 和 robots 的域名。
