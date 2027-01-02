import type { ProjectSlug } from "./portfolio";

/** A detail cut from a picture of one of the projects. */
export interface CloseUp {
  slug: ProjectSlug;
  src: string;
  width: number;
  height: number;
}

const tile = (
  slug: ProjectSlug,
  name: string,
  width: number,
  height: number
): CloseUp => ({ slug, src: `/wall/${name}.webp`, width, height });

/** Six columns, set edge to edge. Phones show the first three. */
export const CLOSE_UPS: CloseUp[][] = [
  [
    tile("369-bioenergy", "b-three", 560, 636),
    tile("present-perfect", "p-receipt", 560, 549),
    tile("369-tradedesk", "t-trades", 560, 450),
    tile("369-bioenergy", "b-nine", 560, 636),
    tile("present-perfect", "p-poem", 560, 549),
    tile("diaporium-stockflow", "d-added", 560, 252),
    tile("369-bioenergy", "b-forest", 560, 344),
  ],
  [
    tile("369-tradedesk", "t-balance", 560, 208),
    tile("diaporium-stockflow", "d-signin", 560, 717),
    tile("369-bioenergy", "b-six", 560, 700),
    tile("present-perfect", "p-calendar", 511, 333),
    tile("369-bioenergy", "b-crusher", 560, 670),
    tile("learnops", "l-features", 560, 605),
    tile("369-bioenergy", "b-check", 560, 258),
  ],
  [
    tile("present-perfect", "p-card", 560, 686),
    tile("369-bioenergy", "b-leaves", 560, 350),
    tile("present-perfect", "p-stop", 560, 269),
    tile("ipolog", "i-ledger", 560, 299),
    tile("diaporium-stockflow", "d-best", 560, 384),
    tile("369-bioenergy", "b-poster", 560, 986),
    tile("present-perfect", "p-gifts", 560, 228),
    tile("learnops", "l-activity", 560, 476),
  ],
  [
    tile("diaporium-stockflow", "d-sales", 560, 189),
    tile("369-bioenergy", "b-burner", 560, 390),
    tile("369-tradedesk", "t-chart", 560, 262),
    tile("ipolog", "i-signin", 560, 911),
    tile("369-tradedesk", "t-due", 560, 452),
    tile("learnops", "l-totals", 560, 166),
    tile("369-tradedesk", "t-pay", 560, 220),
    tile("ipolog", "i-greeting", 560, 88),
    tile("369-bioenergy", "b-industries", 560, 1053),
  ],
  [
    tile("369-bioenergy", "b-fire", 560, 670),
    tile("learnops", "l-people", 560, 476),
    tile("369-bioenergy", "b-trunks", 560, 350),
    tile("learnops", "l-welcome", 560, 694),
    tile("diaporium-stockflow", "d-repack", 560, 287),
    tile("369-bioenergy", "b-glow", 560, 700),
    tile("369-tradedesk", "t-total", 560, 217),
  ],
  [
    tile("learnops", "l-headline", 560, 137),
    tile("ipolog", "i-profit", 560, 196),
    tile("present-perfect", "p-headline", 560, 414),
    tile("369-bioenergy", "b-compressed", 560, 215),
    tile("diaporium-stockflow", "d-stock", 560, 252),
    tile("369-bioenergy", "b-shavings", 560, 584),
    tile("ipolog", "i-cards", 560, 138),
    tile("present-perfect", "p-search", 560, 403),
    tile("369-bioenergy", "b-share", 560, 986),
  ],
];
