// Brand marks are not shipped: lucide-react removed its brand glyphs in v1, and
// a hand-drawn path for these two is not worth the risk of a misdrawn logo.
// Every surface that used them keeps its text label, so nothing depends on the
// glyph. HackerRank keeps the same treatment.
type IconProps = { className?: string }

export const HackerRankIcon = (_props: IconProps) => null
export const GithubIcon = (_props: IconProps) => null
export const LinkedinIcon = (_props: IconProps) => null
