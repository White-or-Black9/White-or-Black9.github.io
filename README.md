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

可以使用 [Pages CMS](https://app.pagescms.org/) 在浏览器中管理文章、想法、照片墙和首页简介。首次使用时，用 GitHub 登录，在安装应用时只选择 `White-or-Black9/White-or-Black9.github.io`，然后打开该仓库的 `main` 分支。后台配置保存在 `.pages.yml`。

点击保存会提交到当前分支。保存到 `main` 会触发 GitHub Pages 发布。新建文章和想法默认勾选草稿，取消勾选再保存即可显示在博客上。草稿一旦保存，文件也会进入公开仓库，请只在本地或未保存的编辑器中保留私密内容。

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
src/data/photos.json
```

在 Pages CMS 的「照片墙」中添加一项并上传或选择图片。手动编辑时，先把图片放到 `public/images/` 下，再在 JSON 数组里加一项。首页展示数组的前 3 张：

```json
{
  "src": "/images/hero/p.jpg",
  "title": "日常照片",
  "date": "2026-05-07",
  "group": "随拍"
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

构建结果会输出到 `dist/`，GitHub Pages、Cloudflare Pages 等静态托管平台都发布这个目录。

## GitHub Pages 部署

本站的主要线上地址是：

```text
https://white-or-black9.github.io/
```

仓库中的 `.github/workflows/deploy-pages.yml` 会在代码推送到 `main` 后自动：

1. 安装锁定版本的依赖。
2. 运行 Astro 类型与内容检查。
3. 构建静态网站到 `dist/`。
4. 将构建结果发布到 GitHub Pages。

也可以在 GitHub 仓库的 `Actions` 页面手动运行 `Deploy to GitHub Pages` 工作流。

首次启用时，在仓库的 `Settings → Pages` 中确认 `Build and deployment` 的来源是 `GitHub Actions`。

如果以后绑定自定义域名，需要同时更新仓库的 Pages 域名设置，以及工作流中的 `SITE_URL`。

## Cloudflare Pages 备用部署

Cloudflare Pages 可以继续作为备用部署。连接 GitHub 仓库后使用：

```text
Framework preset: Astro
Build command: npm run build
Build output directory: dist
Root directory: /
```

环境变量填写：

```text
ASTRO_TELEMETRY_DISABLED=1
SITE_URL=https://你的项目名.pages.dev
```

`SITE_URL` 必须显式设置为 Cloudflare 实际域名，否则 canonical、RSS、sitemap 和 robots 会默认指向 GitHub Pages。

## 学校服务器临时部署

如果要继续使用学校服务器临时端口部署，必须在部署命令前显式设置环境变量：

```bash
SITE_URL=http://61.157.181.36:8000 npm run deploy:school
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
- `SITE_URL` 控制 canonical、RSS、sitemap 和 robots 的域名；未设置时默认使用 GitHub Pages 主站地址。
