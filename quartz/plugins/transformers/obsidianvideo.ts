import { QuartzTransformerPlugin } from "../types"

// 2026-12-26: a draft starts with ![[<reel>.mp4]] so the video plays inside
// Obsidian. The website already shows the reel from the frontmatter, so a line
// that holds only an mp4 embed is dropped here.
const mp4Line = /^!\[\[[^\]\r\n]+\.mp4(?:\|[^\]\r\n]*)?\]\][ \t]*\r?$/gim

export const ObsidianOnlyVideo: QuartzTransformerPlugin = () => {
  return {
    name: "ObsidianOnlyVideo",
    textTransform(_ctx, src) {
      return src.replace(mp4Line, "")
    },
  }
}
