import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [
    Component.Masthead(),
    Component.SiteNav(),
    Component.Flex({
      components: [{ Component: Component.Search() }, { Component: Component.Darkmode() }],
    }),
  ],
  afterBody: [],
  footer: Component.Footer({
    links: {
      "Newsletter": "https://hhealthaidaily.substack.com",
      "GitHub": "https://github.com/Iressa8655",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.FrontPage(),
    Component.SectionFront(),
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ConditionalRender({
      component: Component.ArticleTitle(),
      condition: (page) => !page.fileData.slug!.endsWith("index"),
    }),
    // one grey meta line, a phone-only Contents, then the reel + quiz;
    // the full tag list moves to the end of the article (2026-12-22)
    Component.ArticleMetaLine(),
    Component.ArticleMobileContents(),
    Component.ArticleReel(),
  ],
  afterBody: [Component.ArticleTagList(), Component.Backlinks()],
  left: [],
  right: [Component.DesktopOnly(Component.TableOfContents())],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  // section fronts show cover cards; the body repeats the title, so no ArticleTitle
  beforeBody: [Component.Breadcrumbs(), Component.SectionFront()],
  left: [],
  right: [],
}
