import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookJournalWhillsIconLight as BookJournalWhillsIconLightClassic, BookJournalWhillsIconRegular as BookJournalWhillsIconRegularClassic, BookJournalWhillsIconSolid as BookJournalWhillsIconSolidClassic, BookJournalWhillsIconThin as BookJournalWhillsIconThinClassic } from "../static/classic/b.js";
import { BookJournalWhillsIconDefault as BookJournalWhillsIconDefaultDuotone, BookJournalWhillsIconLight as BookJournalWhillsIconLightDuotone, BookJournalWhillsIconRegular as BookJournalWhillsIconRegularDuotone, BookJournalWhillsIconThin as BookJournalWhillsIconThinDuotone } from "../static/duotone/b.js";
import { BookJournalWhillsIconLight as BookJournalWhillsIconLightSharp, BookJournalWhillsIconRegular as BookJournalWhillsIconRegularSharp, BookJournalWhillsIconSolid as BookJournalWhillsIconSolidSharp, BookJournalWhillsIconThin as BookJournalWhillsIconThinSharp } from "../static/sharp/b.js";
import { BookJournalWhillsIconLight as BookJournalWhillsIconLightSharpDuotone, BookJournalWhillsIconRegular as BookJournalWhillsIconRegularSharpDuotone, BookJournalWhillsIconSolid as BookJournalWhillsIconSolidSharpDuotone, BookJournalWhillsIconThin as BookJournalWhillsIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookJournalWhillsIconLightClassic,
    "regular": BookJournalWhillsIconRegularClassic,
    "solid": BookJournalWhillsIconSolidClassic,
    "thin": BookJournalWhillsIconThinClassic,
  },
  "duotone": {
    "default": BookJournalWhillsIconDefaultDuotone,
    "light": BookJournalWhillsIconLightDuotone,
    "regular": BookJournalWhillsIconRegularDuotone,
    "thin": BookJournalWhillsIconThinDuotone,
  },
  "sharp": {
    "light": BookJournalWhillsIconLightSharp,
    "regular": BookJournalWhillsIconRegularSharp,
    "solid": BookJournalWhillsIconSolidSharp,
    "thin": BookJournalWhillsIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookJournalWhillsIconLightSharpDuotone,
    "regular": BookJournalWhillsIconRegularSharpDuotone,
    "solid": BookJournalWhillsIconSolidSharpDuotone,
    "thin": BookJournalWhillsIconThinSharpDuotone,
  },
};

export const BookJournalWhillsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
