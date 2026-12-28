import fs from "fs"
import path from "path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { joinSegments, pathToRoot } from "../util/path"
import { QuartzPluginData } from "../plugins/vfile"

const SUBSTACK = "https://hhealthaidaily.substack.com"

// The ten sections, in the order of the nav (her plan, 2026-12-20; World added 2026-12-27).
const SECTIONS: [string, string][] = [
  ["Medicine", "One MRCS topic a day, in depth"],
  ["Medical Technology", "AI methods and trends, explained"],
  ["Research", "Skills, papers and ideas"],
  ["Business", "One company or idea a day"],
  ["Academic Writing", "One IELTS piece, taken apart"],
  ["English", "Words and phrases, with shorts"],
  ["Sports", "Technique and training"],
  ["Personal Development", "The mind and the longer view"],
  ["Biographies", "One remarkable life a day"],
  ["World", "World news and politics, explained"],
]

export type Post = {
  slug: string
  title: string
  subtitle: string
  section: string
  date: string
  dek: string
  cover?: string
  members: boolean
  ig: string
}

// Quartz serves attachment names with spaces turned into hyphens.
const served = (name: string) => "attachments/" + path.basename(name).replace(/ /g, "-")

// Cover = frontmatter `cover`, else the best picture in the post: a figure,
// cover or photo (.jpg) beats a text crop (.png), which looks bad as a card.
function findCover(file: QuartzPluginData, raw: string): string | undefined {
  const fm = file.frontmatter as Record<string, unknown> | undefined
  if (fm?.cover) return served(String(fm.cover))
  const pics = [
    ...raw.matchAll(/!\[\[([^\]|]+?\.(?:png|jpe?g|webp|gif))/gi),
    ...raw.matchAll(/<img[^>]+src="([^"]+\.(?:png|jpe?g|webp|gif))"/gi),
  ].map((m) => m[1])
  if (pics.length === 0) return undefined
  const score = (n: string) =>
    (/cover|fig|photo|banner/i.test(n) ? 2 : 0) + (/\.jpe?g$/i.test(n) ? 1 : 0)
  const best = [...pics].sort((a, b) => score(b) - score(a))[0]
  return served(best)
}

// Dek = frontmatter `description`, else the first plain prose paragraph
// (skips the reel and podcast block at the top of every post).
function findDek(file: QuartzPluginData, raw: string): string {
  const fm = file.frontmatter as Record<string, unknown> | undefined
  if (fm?.description) return String(fm.description)
  const body = raw.replace(/^---[\s\S]*?---/, "")
  for (const para of body.split(/\n\s*\n/)) {
    // drop HTML tags (colour spans, marks) so coloured prose still counts
    const line = para.replace(/<[^>]+>/g, "").trim()
    if (!/^[A-Z]/.test(line) || line.length < 60) continue
    const plain = line.replace(/\[\[[^\]|]*\|?([^\]]*)\]\]/g, "$1").replace(/[*_=`]/g, "")
    const first = plain.split(/(?<=[.?!])\s/)[0]
    return first.length > 180 ? first.slice(0, 177) + "…" : first
  }
  return ""
}

function readRaw(file: QuartzPluginData): string {
  try {
    return fs.readFileSync(path.resolve(file.filePath!), "utf8")
  } catch {
    return ""
  }
}

// First Instagram reel in frontmatter `ig` (one link or a list), else "".
const igLink = (v: unknown): string =>
  String((Array.isArray(v) ? v[0] : v) ?? "").match(
    /^https:\/\/www\.instagram\.com\/reel\/[\w-]+/,
  )?.[0] ?? ""

export function collectPosts(allFiles: QuartzPluginData[]): Post[] {
  const posts = allFiles
    .filter((f) => f.slug?.includes("/Daily-Growth/") && !f.slug.endsWith("/index"))
    .map((f) => {
      const fm = (f.frontmatter ?? {}) as Record<string, unknown>
      const section = f.slug!.split("/")[0].replace(/-/g, " ")
      const raw = readRaw(f)
      return {
        slug: f.slug!,
        title: String(fm.title ?? f.slug),
        subtitle: String(fm.subtitle ?? ""),
        section,
        date: String(fm.date ?? "").slice(0, 10),
        dek: findDek(f, raw),
        cover: findCover(f, raw),
        members: Boolean(fm.members),
        ig: igLink(fm.ig),
      }
    })
  // newest first, then by section order so one day reads like the nav
  const order = (s: string) => SECTIONS.findIndex(([name]) => name === s)
  return posts.sort(
    (a, b) => b.date.localeCompare(a.date) || order(a.section) - order(b.section),
  )
}

export function niceDate(iso: string): string {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return ""
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }).toUpperCase()
}

const FrontPage: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  if (fileData.slug !== "index") return null
  const base = pathToRoot(fileData.slug!)
  const link = (slug: string) => joinSegments(base, slug)
  const posts = collectPosts(allFiles)
  const top =
    posts.find((p) => p.section === "Medical Technology" && p.cover) ?? posts[0]
  const rest = posts.filter((p) => p !== top)
  const three = rest.filter((p) => p.cover).slice(0, 3)
  // newest reel of every section, embedded from Instagram (2026-12-25)
  const reels = SECTIONS.map(([name]) => posts.find((p) => p.section === name && p.ig))
    .filter((p): p is Post => Boolean(p))
    .sort((a, b) => b.date.localeCompare(a.date))
  const badge = (p: Post) => (p.members ? <span class="splus">S+</span> : null)
  const kicker = (p: Post) => (
    <div class="kick">
      {niceDate(p.date)} · {p.section}
    </div>
  )

  return (
    <section class="front">
      {reels.length > 0 && (
        <div class="watch">
          <h3 class="rule">Watch</h3>
          <div class="watch-row">
            {reels.map((p) => (
              <div class="watch-card">
                <div class="watch-frame">
                  <iframe
                    src={`${p.ig}/embed`}
                    title={p.title}
                    loading="lazy"
                    scrolling="no"
                    allow="autoplay; encrypted-media; fullscreen"
                  />
                </div>
                <a href={link(p.slug)}>
                  <div class="kick">{p.section}</div>
                  <b>{p.title}</b>
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
      <div class="front-grid">
        <div class="col-latest">
          <h3 class="rule">Latest</h3>
          {rest.slice(0, 8).map((p) => (
            <a class="latest" href={link(p.slug)}>
              {kicker(p)}
              <p>
                {badge(p)}
                {p.title}
                {p.subtitle && <span class="card-subtitle">{p.subtitle}</span>}
              </p>
            </a>
          ))}
        </div>
        <div class="col-top">
          <h3 class="rule">Top story</h3>
          {top && (
            <a class="top" href={link(top.slug)}>
              {top.cover && <img src={link(top.cover)} alt="" />}
              {kicker(top)}
              <h1>{top.title}</h1>
              <p class="dek">{top.dek}</p>
            </a>
          )}
          <div class="three">
            {three.map((p) => (
              <a href={link(p.slug)}>
                {p.cover && <img src={link(p.cover)} alt="" />}
                <div class="kick">{p.section}</div>
                <b>{p.title}</b>
                {p.subtitle && <span class="card-subtitle">{p.subtitle}</span>}
              </a>
            ))}
          </div>
        </div>
        <div class="col-side">
          <h3 class="rule">This week</h3>
          {posts.slice(0, 3).map((p, i) => (
            <a class="numbered" href={link(p.slug)}>
              <i>{i + 1}</i>
              <span>
                {p.title}
                {p.subtitle && <span class="card-subtitle">{p.subtitle}</span>}
              </span>
            </a>
          ))}
          <div class="plus-box">
            <b>Hhealth+ for clinicians</b>
            <ul>
              <li>Daily MRCS topic in depth</li>
              <li>IELTS answers taken apart</li>
              <li>AI trends, the full brief</li>
              <li>The Sunday Anki deck</li>
            </ul>
            <a class="btn" href={SUBSTACK + "/subscribe"} rel="noopener external" data-no-popover>
              Subscribe on Substack
            </a>
          </div>
        </div>
      </div>
      <h3 class="rule sections-head">Ten sections</h3>
      <div class="sections">
        {SECTIONS.map(([name, line]) => {
          const latest = posts.find((p) => p.section === name)
          return (
            <a class="sec" href={link(name.replace(/ /g, "-")) + "/"}>
              <div class="kick">{name}</div>
              <span>{line}</span>
              {latest && <b>{latest.title}</b>}
            </a>
          )
        })}
      </div>
    </section>
  )
}

export default (() => FrontPage) satisfies QuartzComponentConstructor
