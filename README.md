# AI 发现局

[打开 AI 发现局](https://ai-discovery-djq.pages.dev/) · [原始示例站](https://ai-faxianju-atlas.stormy-amber-7101.chatgpt.site)

一个可自行托管的中文 AI 精选资源站。访客可以按类别浏览资源，复制提示词，或把资料收进自己的选题夹。

本期精选、全部资源切换、按收录日期浏览、来源和推荐理由的展示，参考了 [AIHOT](https://github.com/KKKKhazix/AIHOT) 的信息组织方式。本站使用独立设计和示例数据。

## 本地打开

用浏览器打开 `dist/index.html` 即可。HTML、CSS、脚本和插画都在 `dist/` 中，无须安装依赖、运行构建命令或启动服务器。移动或分享本地版本时，请保留整个目录。

## 替换或增加资源

编辑 `dist/resources.js`，在 `window.DISCOVERY_RESOURCES` 数组中复制一条同类记录，再修改字段。数组顺序对应默认的编辑排序。保存文件后刷新页面，即可检查详情、搜索和分类结果。

| 字段 | 填写内容 |
| --- | --- |
| `id` | 唯一的英文短名，例如 `topic-brief`。已发布的 ID 请保持稳定，便于收藏和详情链接继续使用。 |
| `title`、`summary` | 名称和卡片上展示的一句话简介。 |
| `category` | 六选一。趣味网站 `tools`、AI 羊毛 `deals`、AI 博主 `voices`、提示词 `prompts`、开源项目 `open`、工作流 `flows`。 |
| `reason`、`how` | 推荐理由，以及读者可以动手尝试的第一步。 |
| `tags` | 标签字符串数组，例如 `["资料研究", "引用溯源"]`。 |
| `source`、`url` | 原作者或来源名称、公开来源的 HTTPS 网址。本站原创提示词可将网址设为 `""`。 |
| `mark`、`color` | 卡片标记和色值，例如 `"HF"`、`"#926619"`。 |
| `added` | 本站收录日期，格式为 `YYYY-MM-DD`。 |
| `featured` | 可选。设置 `{cover: "notebook", label: "研究工具"}` 后进入首页精选。封面对应 `dist/assets/notebook.webp`，可换成自己的 WebP。 |
| `prompt` | 提示词条目的完整可复制文本。 |
| `conditions` | AI 羊毛条目的适用地区、账号条件、额度或有效期等。仅写有官方依据的条件，限时优惠写明核验日期和到期时间。 |

资源文件中的所有字段均会随网站公开。只填可公开的摘要、链接和已获授权的内容。访客自己的收藏、选题、进度与笔记保存在当前浏览器中，清除网站数据会移除记录。不同设备、浏览器及站点地址各自保存一份。

## 推送到 main 自动发布

修改 `dist/resources.js` 并在本地预览后，将改动推送或合并到 `main`。Cloudflare Pages 会从 GitHub 拉取该提交，把 `dist/` 发布到 [线上站点](https://ai-discovery-djq.pages.dev/)。

Pages 项目名为 `ai-discovery`，使用 GitHub 原生集成，生产分支为 `main`，项目根目录为仓库根目录，构建命令为 `exit 0`，输出目录为 `dist`。项目仅开启生产分支自动部署。可以在 Cloudflare 项目的 **Deployments** 页面查看最近一次部署的提交和状态。[Cloudflare GitHub 集成说明](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/)

这个纯静态站可以在 Pages 免费计划额度内托管。中国大陆不同地区和运营商访问默认域名的速度与可达性，需要在目标网络实测。Cloudflare 中国网络另有服务条件。[Pages 免费计划限制](https://developers.cloudflare.com/pages/platform/limits/) · [Cloudflare 中国网络说明](https://developers.cloudflare.com/china-network/)

## 许可

项目源码采用 [MIT 许可证](LICENSE)。第三方网站、作品和品牌各自保留原有权利。
