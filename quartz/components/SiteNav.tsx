import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { joinSegments, pathToRoot } from "../util/path"
import { classNames } from "../util/lang"

// Six sections in the bar, four under More (her choice, 2026-12-20; World added 2026-12-27).
const MAIN = [
  "Medicine",
  "Medical Technology",
  "Research",
  "Business",
  "Academic Writing",
  "English",
]
const MORE = ["Sports", "Personal Development", "Biographies", "World"]

const SiteNav: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
  const baseDir = pathToRoot(fileData.slug!)
  const slug = fileData.slug ?? ""
  const href = (label: string) => joinSegments(baseDir, label.replace(/ /g, "-")) + "/"
  const active = (label: string) => {
    const seg = label.replace(/ /g, "-")
    return slug === seg || slug.startsWith(seg + "/")
  }
  return (
    <nav class={classNames(displayClass, "site-nav")}>
      <ul>
        {MAIN.map((label) => (
          <li class={active(label) ? "active" : ""}>
            <a href={href(label)}>{label}</a>
          </li>
        ))}
        <li class="more">
          <details>
            <summary>☰ More</summary>
            <div class="more-menu">
              {MORE.map((label) => (
                <a class={active(label) ? "active" : ""} href={href(label)}>
                  {label}
                </a>
              ))}
            </div>
          </details>
        </li>
      </ul>
    </nav>
  )
}

export default (() => SiteNav) satisfies QuartzComponentConstructor
