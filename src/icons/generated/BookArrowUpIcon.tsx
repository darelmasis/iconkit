import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookArrowUpIconLight as BookArrowUpIconLightClassic, BookArrowUpIconRegular as BookArrowUpIconRegularClassic, BookArrowUpIconSolid as BookArrowUpIconSolidClassic, BookArrowUpIconThin as BookArrowUpIconThinClassic } from "../static/classic/b.js";
import { BookArrowUpIconDefault as BookArrowUpIconDefaultDuotone, BookArrowUpIconLight as BookArrowUpIconLightDuotone, BookArrowUpIconRegular as BookArrowUpIconRegularDuotone, BookArrowUpIconThin as BookArrowUpIconThinDuotone } from "../static/duotone/b.js";
import { BookArrowUpIconLight as BookArrowUpIconLightSharp, BookArrowUpIconRegular as BookArrowUpIconRegularSharp, BookArrowUpIconSolid as BookArrowUpIconSolidSharp, BookArrowUpIconThin as BookArrowUpIconThinSharp } from "../static/sharp/b.js";
import { BookArrowUpIconLight as BookArrowUpIconLightSharpDuotone, BookArrowUpIconRegular as BookArrowUpIconRegularSharpDuotone, BookArrowUpIconSolid as BookArrowUpIconSolidSharpDuotone, BookArrowUpIconThin as BookArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookArrowUpIconLightClassic,
    "regular": BookArrowUpIconRegularClassic,
    "solid": BookArrowUpIconSolidClassic,
    "thin": BookArrowUpIconThinClassic,
  },
  "duotone": {
    "default": BookArrowUpIconDefaultDuotone,
    "light": BookArrowUpIconLightDuotone,
    "regular": BookArrowUpIconRegularDuotone,
    "thin": BookArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": BookArrowUpIconLightSharp,
    "regular": BookArrowUpIconRegularSharp,
    "solid": BookArrowUpIconSolidSharp,
    "thin": BookArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookArrowUpIconLightSharpDuotone,
    "regular": BookArrowUpIconRegularSharpDuotone,
    "solid": BookArrowUpIconSolidSharpDuotone,
    "thin": BookArrowUpIconThinSharpDuotone,
  },
};

export const BookArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
