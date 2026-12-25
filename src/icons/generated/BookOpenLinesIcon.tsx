import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookOpenLinesIconLight as BookOpenLinesIconLightClassic, BookOpenLinesIconRegular as BookOpenLinesIconRegularClassic, BookOpenLinesIconSolid as BookOpenLinesIconSolidClassic, BookOpenLinesIconThin as BookOpenLinesIconThinClassic } from "../static/classic/b.js";
import { BookOpenLinesIconDefault as BookOpenLinesIconDefaultDuotone, BookOpenLinesIconLight as BookOpenLinesIconLightDuotone, BookOpenLinesIconRegular as BookOpenLinesIconRegularDuotone, BookOpenLinesIconThin as BookOpenLinesIconThinDuotone } from "../static/duotone/b.js";
import { BookOpenLinesIconLight as BookOpenLinesIconLightSharp, BookOpenLinesIconRegular as BookOpenLinesIconRegularSharp, BookOpenLinesIconSolid as BookOpenLinesIconSolidSharp, BookOpenLinesIconThin as BookOpenLinesIconThinSharp } from "../static/sharp/b.js";
import { BookOpenLinesIconLight as BookOpenLinesIconLightSharpDuotone, BookOpenLinesIconRegular as BookOpenLinesIconRegularSharpDuotone, BookOpenLinesIconSolid as BookOpenLinesIconSolidSharpDuotone, BookOpenLinesIconThin as BookOpenLinesIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookOpenLinesIconLightClassic,
    "regular": BookOpenLinesIconRegularClassic,
    "solid": BookOpenLinesIconSolidClassic,
    "thin": BookOpenLinesIconThinClassic,
  },
  "duotone": {
    "default": BookOpenLinesIconDefaultDuotone,
    "light": BookOpenLinesIconLightDuotone,
    "regular": BookOpenLinesIconRegularDuotone,
    "thin": BookOpenLinesIconThinDuotone,
  },
  "sharp": {
    "light": BookOpenLinesIconLightSharp,
    "regular": BookOpenLinesIconRegularSharp,
    "solid": BookOpenLinesIconSolidSharp,
    "thin": BookOpenLinesIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookOpenLinesIconLightSharpDuotone,
    "regular": BookOpenLinesIconRegularSharpDuotone,
    "solid": BookOpenLinesIconSolidSharpDuotone,
    "thin": BookOpenLinesIconThinSharpDuotone,
  },
};

export const BookOpenLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
