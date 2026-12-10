# Video original language

The video original language is a local workspace preference shared by all projects. It controls newly generated spoken dialogue, native-video audio prompts, and subtitle source language.

## Configuration

- Use **Settings → Video original language** as the primary configuration entry.
- Use the compact **中文 / EN** control in the episode storyboard header for quick switching.
- Supported values are `zh` and `en`; the default is `zh`.
- The preference is saved in `LOCAL_DATA_DIR/workspace.json`. When no preference has been saved, the app reads `VIDEO_LANGUAGE` (set it to `zh` or `en`); without either, it uses `zh`.

## Project language is a separate setting

Use **Project language** in the project sidebar to correct the language of that project’s creative content. This does not translate existing text or change the workspace’s spoken-language preference. Conversely, changing the video original language does not edit the manuscript or re-render existing clips.

## Runtime behavior

- The selection applies to future generation and does not silently replace an existing video.
- Dialogue is translated to the selected language before the video provider is called.
- Video prompts include a strict language lock and exact spoken line.
- Subtitle generation treats the selected video language as its source language, then produces the remaining subtitle locales.
- If dialogue translation fails, video generation stops instead of producing speech in the wrong language.
