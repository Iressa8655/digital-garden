import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { joinSegments, pathToRoot } from "../util/path"
import { collectPosts, niceDate } from "./FrontPage"

const SECTIONS = [
  "Medicine",
  "Medical Technology",
  "Research",
  "Business",
  "Academic Writing",
  "English",
  "Sports",
  "Personal Development",
  "Biographies",
  "World",
]

// Section front door: the section's daily readings as cover cards, newest first.
const SectionFront: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  const slug = fileData.slug ?? ""
  const parts = slug.split("/")
  if (parts.length !== 2 || parts[1] !== "index") return null
  const section = parts[0].replace(/-/g, " ")
  if (!SECTIONS.includes(section)) return null
  const base = pathToRoot(fileData.slug!)
  const posts = collectPosts(allFiles).filter((p) => p.section === section)
  return (
    <section class="section-front">
      <div class="kick">Hhealth · {section}</div>
      <h1 class="section-title">{section}</h1>
      {posts.length === 0 ? (
        <p class="section-empty">The first reading arrives soon.</p>
      ) : (
        <div class="cards">
          {posts.slice(0, 9).map((p) => (
            <a class="card" href={joinSegments(base, p.slug)}>
              {p.cover && <img src={joinSegments(base, p.cover)} alt="" />}
              <div class="kick">
                {niceDate(p.date)}
                {p.members ? " · Members" : ""}
              </div>
              <b>{p.title}</b>
              {p.subtitle && <span class="card-subtitle">{p.subtitle}</span>}
              {p.dek && <span>{p.dek}</span>}
            </a>
          ))}
        </div>
      )}
      <h3 class="rule">About this section</h3>
    </section>
  )
}

export default (() => SectionFront) satisfies QuartzComponentConstructor
