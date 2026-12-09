# 周翔 · Xiang Zhou

中国地质大学（武汉）个人学术主页。入口页默认显示中文，英文版位于 `en/index.html`。内容包括硕士招生、研究方向、代表性论文与著作、学术经历和动态。

The bilingual academic homepage of Xiang Zhou at China University of Geosciences (Wuhan). Chinese is the default language. The English page is available at `en/index.html`.

## 预览与维护

直接打开 `index.html` 即可离线浏览，外部链接需要联网。也可以在项目目录运行 `python -m http.server 8000`，然后访问 [本地预览](http://localhost:8000/)。

- 在 `content.mjs` 中更新双语简介、论文和动态，在 `exploration.mjs` 中更新研究探索。修改后运行 `node build.mjs` 重新生成两份 HTML。
- `geology.js` 绘制并更新研究区的概念剖面。`main.js` 管理移动端导航、研究标签页、成果检索、引用复制、动态筛选和回首页按钮。
- `style.css` 管理响应式布局。访客开启“减少动态效果”时，剖面以静态形式显示。
- 校内主页、论文 DOI、ORCID、学校招生目录和图片出处可从网页进入。首图为 NASA 国际空间站影像，肖像来自校内主页。

## GitHub Pages

将项目文件推送到 `main`。在仓库 **Settings → Pages** 中选择 **Deploy from a branch**，设置为 **main** 和 **/ (root)**，然后保存。生成的 HTML 已包含在仓库内，发布无需安装依赖或运行构建。

发布后的地址为 [XiangZhouScholarWeb](https://xiangzhouforgeology.github.io/XiangZhouScholarWeb/)。
