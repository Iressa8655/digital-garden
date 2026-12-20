import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { joinSegments, pathToRoot } from "../util/path"

const SUBSTACK = "https://hhealthaidaily.substack.com"

// Utility row plus the HHEALTH wordmark, STAT-style masthead (direction C).
const Masthead: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const baseDir = pathToRoot(fileData.slug!)
  return (
    <div class="masthead">
      <div class="mast-util">
        <a class="pill" href={joinSegments(baseDir, "Medicine") + "/"}>MRCS</a>
        <a class="pill" href={joinSegments(baseDir, "Academic-Writing") + "/"}>IELTS</a>
        <a class="pill" href={joinSegments(baseDir, "Today")}>TODAY</a>
        <span class="mast-right">
          <a href={SUBSTACK} rel="noopener external" data-no-popover>NEWSLETTER</a>
          <a href={SUBSTACK + "/account/login"} rel="noopener external" data-no-popover>
            LOG IN
          </a>
          <a class="mast-sub" href={SUBSTACK + "/subscribe"} rel="noopener external" data-no-popover>
            SUBSCRIBE
          </a>
        </span>
      </div>
      <a class="mast-brand" href={baseDir}>
        <span class="mast-word">HHEALTH</span>
        <span class="mast-tag">
          A doctor's daily briefing
          <br />
          on medicine, AI and writing
        </span>
      </a>
    </div>
  )
}

export default (() => Masthead) satisfies QuartzComponentConstructor
