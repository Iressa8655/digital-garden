import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

const ArticleTitle: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
  const title = fileData.frontmatter?.title
  // optional second line, e.g. Biographies: title = person, subtitle = hook
  const subtitle = fileData.frontmatter?.subtitle
  if (title) {
    return (
      <>
        <h1 class={classNames(displayClass, "article-title")}>{title}</h1>
        {subtitle && <p class="article-subtitle">{String(subtitle)}</p>}
      </>
    )
  } else {
    return null
  }
}

ArticleTitle.css = `
.article-title {
  margin: 2rem 0 0 0;
}
.article-subtitle {
  font-family: var(--headerFont);
  font-size: 1.35rem;
  line-height: 1.35;
  color: var(--darkgray);
  margin: 0.4rem 0 0.6rem;
}
`

export default (() => ArticleTitle) satisfies QuartzComponentConstructor
