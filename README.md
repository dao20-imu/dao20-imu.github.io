# 第一届手抓饼民间学术讨论班 · The DAO20 Shouzhuabing Seminar

本项目是我们本科同班同学举办“民间学术讨论班”的网站建设页面，第一届讨论班的初步讨论方案与灵感素材在 [assets](./assets) 目录中。

我们本科是**内蒙古大学，2021 级 – 2025 届，数学科学学院，数理基础科学专业**（暗号：`DAO20`）。

> **公理 1.1（手抓饼公理）**：形式自由主义（只要能加就行）× 内容自由主义（不必和数学相关）= 手抓饼。

---

## 技术栈与特性

- **框架**：Astro 5（纯静态生成，零后端运维成本）
- **数学公式**：构建期 KaTeX 渲染（无外网 CDN 依赖，国内访问秒开）
- **双语彩蛋**：支持 `中文` / `EN (国际化)` 一键切换
- **内容驱动**：报告议题存放在 `src/content/talks/*.md`，提 PR 即可新增报告
- **自动部署**：`.github/workflows/deploy.yml` 推送 `main` 分支自动构建并发布至 GitHub Pages
- **域名配置**：`public/CNAME` 已预置 `手抓饼.site` 的 Punycode（`xn--kpu3fz53n.site`）

## 本地开发

```bash
npm install
npm run dev      # 本地预览 http://localhost:4321
npm run build    # 生成静态站点至 dist/
```

> Windows PowerShell 若提示执行策略限制，请改用 `npm.cmd run dev` / `npm.cmd run build`。

## 如何投稿议题

1. **GitHub Issue 表单**：在仓库 Issues 中点击 **New Issue → 报告议题投稿 / Submit a Talk**。
2. **Pull Request**：在 `src/content/talks/` 下参考现有文件新建 `.md` 文件并提交 PR。

## 上线与域名绑定清单（GitHub Org: `dao20-imu`）

1. 在 GitHub 创建免费 Organization：`dao20-imu`
2. 在组织下新建公开仓库：`dao20-imu.github.io`
3. 推送本地仓库到 GitHub：
   ```bash
   git remote add origin https://github.com/dao20-imu/dao20-imu.github.io.git
   git push -u origin main
   ```
4. 在仓库 **Settings → Pages** 中将 Build and deployment Source 设为 **GitHub Actions**，Custom domain 填入 `xn--kpu3fz53n.site` 并勾选 **Enforce HTTPS**。
5. 在域名服务商处为 `手抓饼.site`（`xn--kpu3fz53n.site`）添加以下 DNS 解析记录：
   - 4 条 `A` 记录（主机记录 `@`）：`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
   - 1 条 `CNAME` 记录（主机记录 `www`）：指向 `dao20-imu.github.io`
