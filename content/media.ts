/**
 * PHOTOGRAPHY REGISTRY
 * --------------------
 * Every photograph slot on the site is listed here with an art-direction brief.
 * Add licensed / approved images to /public/images and set `src`, `alt`,
 * `credit` and `licence`. Until then, slots render an architectural line
 * drawing in the same frame (and, outside production, the brief).
 *
 * Direction for every image: natural daylight, real working sites (concrete,
 * steel, timber), correct PPE and safe practice, unposed moments, subtle
 * natural grading. Represent the markets Axtara serves — Jamaica, Guyana,
 * Nigeria and the United States — and women and men across field, supervision,
 * engineering and management roles.
 *
 * Do not use images copied from competitor websites, watermarked or unlicensed
 * stock, or obviously AI-generated people. Never present an illustrative site as
 * an Axtara customer project.
 */
export type Drawing = "tower" | "residential" | "civil" | "plan" | "interior";

export type MediaSlot = {
  brief: string;
  alt: string;
  src: string | null;
  credit: string | null;
  licence: string | null;
  /** Line drawing shown until a licensed photograph is supplied. */
  drawing: Drawing;
};

const slot = (drawing: Drawing, brief: string, alt: string): MediaSlot => ({ brief, alt, drawing, src: null, credit: null, licence: null });

export const media: Record<string, MediaSlot> = {
  hero: slot(
    "tower",
    "Wide, documentary frame: a site supervisor (Caribbean or West African) reviews the morning's progress on a tablet with a foreman at the edge of an active concrete frame, crew working behind them. Morning light, 21:9 crop, faces not covered by UI.",
    "A site supervisor reviews progress on a tablet with a foreman on an active building site.",
  ),
  gc: slot(
    "tower",
    "Project manager or engineer overlooking an active commercial site from an upper slab, drawings or tablet in hand. Correct PPE. 4:5 portrait crop.",
    "A project manager looks over an active commercial construction site.",
  ),
  re: slot(
    "residential",
    "Development manager and site engineer walking a residential development under construction, reviewing a drawing set. 4:5 portrait crop.",
    "A development manager and site engineer review drawings on a residential development under construction.",
  ),
  sub: slot(
    "interior",
    "Trade supervisor (electrical or MEP) briefing a small crew at the start of a shift, lead hand checking a phone. Correct harnesses and PPE. 4:5 portrait crop.",
    "A trade supervisor briefs an electrical crew at the start of a shift.",
  ),
  infra: slot(
    "civil",
    "Civil works crew in high-visibility PPE on a road or drainage corridor, engineer with a tablet beside plant.",
    "A civil engineering crew works on a drainage corridor while an engineer records progress on a tablet.",
  ),
  field: slot(
    "tower",
    "Site supervisor in correct PPE reviewing a phone with a steel-fixing crew on an active commercial slab — natural light, Caribbean or West African site.",
    "A site supervisor reviews the day's attendance with her crew on a commercial building site.",
  ),
  about: slot(
    "interior",
    "Office-to-field collaboration: project manager and supervisor at a site cabin table with drawings and a laptop.",
    "A project manager and site supervisor plan the week in a site office.",
  ),
  workday: slot(
    "plan",
    "Early morning at a site gate: crews arriving and clocking in, supervisor greeting them. Soft dawn light, 16:9.",
    "Crews arrive at a construction site gate at the start of the day.",
  ),
  training: slot(
    "interior",
    "A toolbox talk or site induction: a supervisor leads a short safety briefing for a mixed crew, one worker following on a phone. 16:10.",
    "A supervisor leads a short safety briefing for a site crew.",
  ),
  cta: slot(
    "plan",
    "Late-afternoon wide shot of a building under construction with the site team walking the slab. Calm, warm light, room for text on the left.",
    "A site team walks a building under construction in late-afternoon light.",
  ),
};
