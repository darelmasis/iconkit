import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookCircleArrowUpIconLight as BookCircleArrowUpIconLightClassic, BookCircleArrowUpIconRegular as BookCircleArrowUpIconRegularClassic, BookCircleArrowUpIconSolid as BookCircleArrowUpIconSolidClassic, BookCircleArrowUpIconThin as BookCircleArrowUpIconThinClassic } from "../static/classic/b.js";
import { BookCircleArrowUpIconDefault as BookCircleArrowUpIconDefaultDuotone, BookCircleArrowUpIconLight as BookCircleArrowUpIconLightDuotone, BookCircleArrowUpIconRegular as BookCircleArrowUpIconRegularDuotone, BookCircleArrowUpIconThin as BookCircleArrowUpIconThinDuotone } from "../static/duotone/b.js";
import { BookCircleArrowUpIconLight as BookCircleArrowUpIconLightSharp, BookCircleArrowUpIconRegular as BookCircleArrowUpIconRegularSharp, BookCircleArrowUpIconSolid as BookCircleArrowUpIconSolidSharp, BookCircleArrowUpIconThin as BookCircleArrowUpIconThinSharp } from "../static/sharp/b.js";
import { BookCircleArrowUpIconLight as BookCircleArrowUpIconLightSharpDuotone, BookCircleArrowUpIconRegular as BookCircleArrowUpIconRegularSharpDuotone, BookCircleArrowUpIconSolid as BookCircleArrowUpIconSolidSharpDuotone, BookCircleArrowUpIconThin as BookCircleArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookCircleArrowUpIconLightClassic,
    "regular": BookCircleArrowUpIconRegularClassic,
    "solid": BookCircleArrowUpIconSolidClassic,
    "thin": BookCircleArrowUpIconThinClassic,
  },
  "duotone": {
    "default": BookCircleArrowUpIconDefaultDuotone,
    "light": BookCircleArrowUpIconLightDuotone,
    "regular": BookCircleArrowUpIconRegularDuotone,
    "thin": BookCircleArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": BookCircleArrowUpIconLightSharp,
    "regular": BookCircleArrowUpIconRegularSharp,
    "solid": BookCircleArrowUpIconSolidSharp,
    "thin": BookCircleArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookCircleArrowUpIconLightSharpDuotone,
    "regular": BookCircleArrowUpIconRegularSharpDuotone,
    "solid": BookCircleArrowUpIconSolidSharpDuotone,
    "thin": BookCircleArrowUpIconThinSharpDuotone,
  },
};

export const BookCircleArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
