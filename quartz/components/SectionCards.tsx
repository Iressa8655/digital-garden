import path from "path"
import { QuartzPluginData } from "../plugins/vfile"
import { FullSlug, joinSegments, pathToRoot, resolveRelative } from "../util/path"

// Card listing for a folder index that opts in with `layout: cards`
// (added 2026-12-22 for Medicine/Daily Growth, reusable for every section).
//
// Folder index frontmatter:
//   layout: cards
//   follow: { YouTube: https://…, Instagram: https://… }   optional link row
//   filters: [Anatomy, Physiology, Pathology]               optional chips
//
// Each post's frontmatter feeds its card:
//   cover, title, subtitle (optional), description (teaser), date,
//   part (e.g. "Part A"), topic (e.g. "Upper limb"),
//   area (one of the filters, used by the chips).
// Long nested tags stay in the frontmatter and are never shown here.

type Card = {
  href: string
  title: string
  subtitle: string
  teaser: string
  date: string
  meta: string
  area: string
  cover?: string
}

const str = (v: unknown) => (v === undefined || v === null ? "" : String(v).trim())
export const areaKey = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-")

function niceDate(iso: string): string {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return ""
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
}

function toCard(current: FullSlug, page: QuartzPluginData): Card {
  const fm = (page.frontmatter ?? {}) as Record<string, unknown>
  const date = str(fm.date).slice(0, 10)
  const meta = [str(fm.part), str(fm.topic), niceDate(date)].filter(Boolean).join(" · ")
  // Quartz serves attachment names with spaces turned into hyphens
  const cover = fm.cover
    ? joinSegments(
        pathToRoot(current),
        "attachments",
        path.basename(str(fm.cover)).replace(/ /g, "-"),
      )
    : undefined
  return {
    href: resolveRelative(current, page.slug!),
    title: str(fm.title) || page.slug!,
    subtitle: str(fm.subtitle),
    teaser: str(fm.description),
    date,
    meta,
    area: str(fm.area),
    cover,
  }
}

export function SectionCards(props: {
  fileData: QuartzPluginData
  pages: QuartzPluginData[]
}) {
  const { fileData, pages } = props
  const current = fileData.slug as FullSlug
  const fm = (fileData.frontmatter ?? {}) as Record<string, unknown>
  const follow = (fm.follow ?? {}) as Record<string, string>
  const filters = Array.isArray(fm.filters) ? (fm.filters as unknown[]).map(str) : []

  const cards = pages
    .filter((p) => p.slug && !p.slug.endsWith("/index") && p.frontmatter)
    .map((p) => toCard(current, p))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))

  const count = (area: string) => cards.filter((c) => c.area === area).length

  return (
    <div class="section-cards">
      {Object.keys(follow).length > 0 && (
        <nav class="sc-follow" aria-label="Follow">
          <span>Follow</span>
          {Object.entries(follow).map(([label, url]) => (
            <a href={url} target="_blank" rel="noopener">
              {label}
            </a>
          ))}
        </nav>
      )}

      {filters.length > 0 && (
        <div class="sc-chips" role="group" aria-label="Filter by syllabus area">
          <button type="button" class="sc-chip active" data-area="">
            All <i>{cards.length}</i>
          </button>
          {filters.map((f) => (
            <button type="button" class="sc-chip" data-area={areaKey(f)}>
              {f} <i>{count(f)}</i>
            </button>
          ))}
        </div>
      )}

      <div class="sc-list">
        {cards.map((c) => (
          <a class="sc-card" href={c.href} data-area={c.area ? areaKey(c.area) : ""}>
            <div class="sc-thumb">{c.cover && <img src={c.cover} alt="" loading="lazy" />}</div>
            <div class="sc-text">
              {c.area && <span class="sc-area">{c.area}</span>}
              <b class="sc-title">{c.title}</b>
              {c.subtitle && <span class="card-subtitle">{c.subtitle}</span>}
              {c.meta && <span class="sc-meta">{c.meta}</span>}
              {c.teaser && <p class="sc-teaser">{c.teaser}</p>}
            </div>
          </a>
        ))}
      </div>
      <p class="sc-empty" hidden>
        No questions in this area yet. The next one is on its way.
      </p>
    </div>
  )
}
