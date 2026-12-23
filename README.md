# 产品演示网站

基于 React 和 Vite 的静态产品介绍页，可部署到 GitHub Pages。

## 本地预览

```bash
npm install
npm run dev
```

## 发布演示视频

在仓库的 GitHub Release 上传 WebM 视频，并将文件命名为 `product-demo.webm`。网站默认从以下地址加载最新 Release 中的视频：

```text
https://github.com/DHXia/Test/releases/latest/download/product-demo.webm
```

如果想使用其他视频地址，可在构建时设置 `VITE_VIDEO_URL` 环境变量。

## 部署到 GitHub Pages

将更改推送到 `main` 分支后，GitHub Actions 会自动构建并发布网站。首次部署前，在仓库 **Settings → Pages → Build and deployment** 中将 Source 设为 **GitHub Actions**。
