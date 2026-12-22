// Syllabus chips on card listings (layout: cards): show only the cards
// whose data-area matches the chip; "All" (empty area) shows every card.
document.addEventListener("nav", () => {
  const root = document.querySelector(".section-cards")
  if (!root) return
  const chips = Array.from(root.querySelectorAll<HTMLButtonElement>(".sc-chip"))
  const cards = Array.from(root.querySelectorAll<HTMLElement>(".sc-card"))
  const empty = root.querySelector<HTMLElement>(".sc-empty")

  const apply = (area: string) => {
    let shown = 0
    for (const card of cards) {
      const match = area === "" || card.dataset.area === area
      card.hidden = !match
      if (match) shown++
    }
    for (const chip of chips) chip.classList.toggle("active", chip.dataset.area === area)
    if (empty) empty.hidden = shown > 0
  }

  for (const chip of chips) {
    const onClick = () => apply(chip.dataset.area ?? "")
    chip.addEventListener("click", onClick)
    window.addCleanup(() => chip.removeEventListener("click", onClick))
  }
})
