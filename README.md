# ICS 2027 · 第一届国际手抓饼大会（International Congress of Shouzhuabing）

本项目是 **DAO20 民间学术共同体**在 **IMU** 精神渊源下筹办的“民间学术讨论班 / 国际手抓饼大会（ICS 2027）”官方网站，第一届初步讨论方案与灵感素材保存在 [assets](./assets) 目录中。

> **公理 1.1（手抓饼公理）**：形式自由主义（只要能加就行）× 内容自由主义（不必和数学相关）= 手抓饼。

---

## 设计与技术特性

- **视觉体例**：致敬国际数学家大会（ICM）官网风格，设大会特邀报告（Plenary Lectures）、分组报告（Sectional Lectures）、手抓饼奖章（Medals）、食宿资助计划（Grants）与卫星活动（Satellite Events）
- **纯静态零后端**：Astro 5 构建，免费托管于 GitHub Pages
- **构建期 KaTeX 公式**：无需外部 CDN，国内秒开
- **双语一键切换**：`中文` / `EN` 国际化模式
- **Markdown 驱动议程**：报告存放在 `src/content/talks/*.md`，提 PR 即可自动上线
- **域名配置**：`public/CNAME` 已预置 `手抓饼.site` 的标准 Punycode（`xn--kpu3fz53n.site`）

## 本地开发

```bash
npm install
npm run dev      # 本地预览 http://localhost:4321
npm run build    # 构建静态站点至 dist/
```

> Windows PowerShell 若提示脚本执行策略受限，请改用 `npm.cmd run dev` / `npm.cmd run build`。

## 上线与域名绑定清单（GitHub Org: `dao20-imu`）

1. 创建免费 GitHub Organization：`dao20-imu`
2. 在组织下新建公开仓库：`dao20-imu.github.io`
3. 推送本地仓库：
   ```bash
   git remote add origin https://github.com/dao20-imu/dao20-imu.github.io.git
   git push -u origin main
   ```
4. 在仓库 **Settings → Pages** 中将 Source 设为 **GitHub Actions**，Custom domain 填入 `xn--kpu3fz53n.site` 并勾选 **Enforce HTTPS**。
5. 在域名服务商处为 `手抓饼.site`（`xn--kpu3fz53n.site`）配置 DNS：
   - 4 条 `A` 记录（`@`）：`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
   - 1 条 `CNAME` 记录（`www`）：`dao20-imu.github.io`
