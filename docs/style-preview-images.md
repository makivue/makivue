# 本地风格预览图

风格库有 **351 个可选风格，306 张不同的预览图**。其中 278 张为模型生成的预览，28 张为编辑设计的概念封面。64 个动画风格中有 45 个复用同媒介样图；界面会标注「媒介示意」。选择风格时，应用的是所选风格的提示词，而不是示意图所属风格的提示词。

原图位于 `public/style-previews/`，缩略图位于其 `thumbs/256/` 和 `thumbs/384/` 子目录，随源码分发。查找某个风格的图片时，请使用 `getStylePreviewSrc` 返回的路径；复用样图时，文件名并不是当前风格的 key。

使用自己的 Google Vertex AI 凭据重新生成指定风格：

```bash
npm run style-previews:generate -- --dry-run --only chinese-ink
npm run style-previews:generate -- --only chinese-ink
```

第一条只列出将处理的风格，不调用模型。第二条在需要生成新图时会调用供应商并可能产生费用；已有可复用的临时源图时，无需再次生成。原图和缩略图写入上述源码目录，审核后再提交。`--out-dir` 可指定临时源文件目录，写入失败后可从原目录继续。

本地 `GET/POST /api/admin/style-previews` 支持预检查和写入准备好的 PNG、JPEG、WebP：单张不超过 32 MiB / 40 百万像素，拒绝动画、损坏图片和不安全路径。接口返回本机 URL，不需要发布令牌或云存储账号。

要更新一个已有专属预览，可用 `--force` 覆盖该预览。若要为复用样图的动画风格新增专图，还需调整 [`previewStyleKey` 映射](../src/lib/global-animation-styles.ts)；不要覆盖其他风格共用的图片。

用户上传的参考图不属于上述随仓素材：项目自定义风格图保存在 `LOCAL_DATA_DIR/media/style/`，自定义风格库图片保存在 `LOCAL_DATA_DIR/media/style-library/`，记录保存在 `LOCAL_DATA_DIR/workspace.json`。不要把这些个人素材或模型凭据提交到 Git。
