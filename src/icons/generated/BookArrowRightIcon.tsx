import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookArrowRightIconLight as BookArrowRightIconLightClassic, BookArrowRightIconRegular as BookArrowRightIconRegularClassic, BookArrowRightIconSolid as BookArrowRightIconSolidClassic, BookArrowRightIconThin as BookArrowRightIconThinClassic } from "../static/classic/b.js";
import { BookArrowRightIconDefault as BookArrowRightIconDefaultDuotone, BookArrowRightIconLight as BookArrowRightIconLightDuotone, BookArrowRightIconRegular as BookArrowRightIconRegularDuotone, BookArrowRightIconThin as BookArrowRightIconThinDuotone } from "../static/duotone/b.js";
import { BookArrowRightIconLight as BookArrowRightIconLightSharp, BookArrowRightIconRegular as BookArrowRightIconRegularSharp, BookArrowRightIconSolid as BookArrowRightIconSolidSharp, BookArrowRightIconThin as BookArrowRightIconThinSharp } from "../static/sharp/b.js";
import { BookArrowRightIconLight as BookArrowRightIconLightSharpDuotone, BookArrowRightIconRegular as BookArrowRightIconRegularSharpDuotone, BookArrowRightIconSolid as BookArrowRightIconSolidSharpDuotone, BookArrowRightIconThin as BookArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookArrowRightIconLightClassic,
    "regular": BookArrowRightIconRegularClassic,
    "solid": BookArrowRightIconSolidClassic,
    "thin": BookArrowRightIconThinClassic,
  },
  "duotone": {
    "default": BookArrowRightIconDefaultDuotone,
    "light": BookArrowRightIconLightDuotone,
    "regular": BookArrowRightIconRegularDuotone,
    "thin": BookArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": BookArrowRightIconLightSharp,
    "regular": BookArrowRightIconRegularSharp,
    "solid": BookArrowRightIconSolidSharp,
    "thin": BookArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookArrowRightIconLightSharpDuotone,
    "regular": BookArrowRightIconRegularSharpDuotone,
    "solid": BookArrowRightIconSolidSharpDuotone,
    "thin": BookArrowRightIconThinSharpDuotone,
  },
};

export const BookArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
