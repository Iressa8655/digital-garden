import fs from "fs"
import path from "path"
import readingTime from "reading-time"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { FullSlug, joinSegments, pathToRoot, resolveRelative } from "../util/path"

// Article page parts (2026-12-22): one grey meta line under the title,
// a vertical reel card with an optional "Your turn" quiz, a collapsible
// Contents for phones, and the full tag list at the bottom.
//
// Post frontmatter used here (all optional):
//   part: Part A            topic: Upper limb
//   reel: 221226-ex76-reel.mp4          (file in content/attachments/)
//   ig: https://www.instagram.com/reel/…/   (one link or a list; shown instead
//                                         of the reel file, 2026-12-25)
//   poster: some-frame.jpg              (default: <reel name>-poster.jpg if it
//                                         exists, else the post's cover)
//   quiz:
//     stem: "A 67-year-old woman …"
//     options: [Axillary nerve, Median nerve, …]   (shown as A, B, C, …)
//     hint: "Where is the fracture, and which movement is lost?"
//     answer: D
//     why: "One or two sentences."

const str = (v: unknown) => (v === undefined || v === null ? "" : String(v).trim())
const fmOf = (p: QuartzComponentProps) =>
  (p.fileData.frontmatter ?? {}) as Record<string, unknown>
const isIndex = (p: QuartzComponentProps) => (p.fileData.slug ?? "").endsWith("index")

// Quartz serves attachment names with spaces turned into hyphens
const attachment = (slug: FullSlug, name: string) =>
  joinSegments(pathToRoot(slug), "attachments", path.basename(name).replace(/ /g, "-"))

const attachmentExists = (name: string) =>
  fs.existsSync(path.resolve("content", "attachments", path.basename(name)))

function niceDate(iso: string): string {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return ""
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
}

// ---- meta line: 22 Dec 2026 · 7 min read · Part A · Upper limb ----
const ArticleMeta: QuartzComponent = (props: QuartzComponentProps) => {
  if (isIndex(props)) return null
  const fm = fmOf(props)
  const date = niceDate(str(fm.date).slice(0, 10))
  const minutes = props.fileData.text ? Math.ceil(readingTime(props.fileData.text).minutes) : 0
  const bits = [date, minutes ? `${minutes} min read` : "", str(fm.part), str(fm.topic)]
  const parts = bits.filter(Boolean)
  if (parts.length === 0) return null
  return <p class="article-meta">{parts.join(" · ")}</p>
}

// ---- reel card + Your turn quiz ----
const ReelQuiz: QuartzComponent = (props: QuartzComponentProps) => {
  if (isIndex(props)) return null
  const fm = fmOf(props)
  const reel = str(fm.reel)
  const quiz = (fm.quiz ?? undefined) as Record<string, unknown> | undefined
  // Instagram embeds at the top of the page (2026-12-25)
  const igs = (Array.isArray(fm.ig) ? fm.ig : [fm.ig])
    .map((v) => str(v).match(/^https:\/\/www\.instagram\.com\/reel\/[\w-]+/)?.[0] ?? "")
    .filter(Boolean)
  if (!reel && !quiz && igs.length === 0) return null
  const slug = props.fileData.slug as FullSlug

  let poster = str(fm.poster)
  if (!poster && reel) {
    const guess = reel.replace(/\.[^.]+$/, "") + "-poster.jpg"
    if (attachmentExists(guess)) poster = guess
  }
  if (!poster) poster = str(fm.cover)

  const options = Array.isArray(quiz?.options) ? (quiz!.options as unknown[]).map(str) : []
  const letter = (i: number) => String.fromCharCode(65 + i)
  const answer = str(quiz?.answer).toUpperCase()
  const answerIdx = answer ? answer.charCodeAt(0) - 65 : -1

  return (
    <div class={`reel-row${quiz ? " has-quiz" : ""}`}>
      {igs.map((link) => (
        <figure class="reel-ig">
          <iframe
            src={`${link}/embed`}
            title="Reel on Instagram"
            loading="lazy"
            scrolling="no"
            allow="autoplay; encrypted-media; fullscreen"
          />
        </figure>
      ))}
      {reel && igs.length === 0 && (
        <figure class="reel-card">
          <video
            src={attachment(slug, reel)}
            poster={poster ? attachment(slug, poster) : undefined}
            controls
            playsInline
            preload="none"
          />
        </figure>
      )}
      {quiz && (
        <aside class="your-turn">
          <div class="yt-kick">Your turn</div>
          {str(quiz.stem) && <p class="yt-stem">{str(quiz.stem)}</p>}
          {options.length > 0 && (
            <ol class="yt-options">
              {options.map((o, i) => (
                <li>
                  <b>{letter(i)}</b> {o}
                </li>
              ))}
            </ol>
          )}
          {str(quiz.hint) && <p class="yt-hint">{str(quiz.hint)}</p>}
          {answer && (
            <details class="yt-answer">
              <summary>Show answer</summary>
              <p>
                <b>
                  {answer}
                  {options[answerIdx] ? `. ${options[answerIdx]}.` : ""}
                </b>{" "}
                {str(quiz.why)}
              </p>
            </details>
          )}
        </aside>
      )}
    </div>
  )
}

// ---- collapsible Contents, shown below 1100px where the side outline is hidden ----
const MobileContents: QuartzComponent = (props: QuartzComponentProps) => {
  if (isIndex(props)) return null
  const toc = props.fileData.toc
  if (!toc || toc.length === 0) return null
  return (
    <details class="mobile-contents">
      <summary>Contents</summary>
      <ol>
        {toc.map((e) => (
          <li class={`depth-${e.depth}`}>
            <a href={`#${e.slug}`}>{e.text}</a>
          </li>
        ))}
      </ol>
    </details>
  )
}

// ---- full tag list at the end of the article ----
const ArticleTags: QuartzComponent = (props: QuartzComponentProps) => {
  if (isIndex(props)) return null
  const tags = props.fileData.frontmatter?.tags ?? []
  if (tags.length === 0) return null
  const slug = props.fileData.slug as FullSlug
  return (
    <div class="article-tags">
      <span>Filed under</span>
      <ul>
        {tags.map((tag) => (
          <li>
            <a class="internal tag-link" href={resolveRelative(slug, `tags/${tag}` as FullSlug)}>
              {tag}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const ArticleMetaLine = (() => ArticleMeta) satisfies QuartzComponentConstructor
export const ArticleReel = (() => ReelQuiz) satisfies QuartzComponentConstructor
export const ArticleMobileContents = (() => MobileContents) satisfies QuartzComponentConstructor
export const ArticleTagList = (() => ArticleTags) satisfies QuartzComponentConstructor
