import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookCircleArrowRightIconLight as BookCircleArrowRightIconLightClassic, BookCircleArrowRightIconRegular as BookCircleArrowRightIconRegularClassic, BookCircleArrowRightIconSolid as BookCircleArrowRightIconSolidClassic, BookCircleArrowRightIconThin as BookCircleArrowRightIconThinClassic } from "../static/classic/b.js";
import { BookCircleArrowRightIconDefault as BookCircleArrowRightIconDefaultDuotone, BookCircleArrowRightIconLight as BookCircleArrowRightIconLightDuotone, BookCircleArrowRightIconRegular as BookCircleArrowRightIconRegularDuotone, BookCircleArrowRightIconThin as BookCircleArrowRightIconThinDuotone } from "../static/duotone/b.js";
import { BookCircleArrowRightIconLight as BookCircleArrowRightIconLightSharp, BookCircleArrowRightIconRegular as BookCircleArrowRightIconRegularSharp, BookCircleArrowRightIconSolid as BookCircleArrowRightIconSolidSharp, BookCircleArrowRightIconThin as BookCircleArrowRightIconThinSharp } from "../static/sharp/b.js";
import { BookCircleArrowRightIconLight as BookCircleArrowRightIconLightSharpDuotone, BookCircleArrowRightIconRegular as BookCircleArrowRightIconRegularSharpDuotone, BookCircleArrowRightIconSolid as BookCircleArrowRightIconSolidSharpDuotone, BookCircleArrowRightIconThin as BookCircleArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookCircleArrowRightIconLightClassic,
    "regular": BookCircleArrowRightIconRegularClassic,
    "solid": BookCircleArrowRightIconSolidClassic,
    "thin": BookCircleArrowRightIconThinClassic,
  },
  "duotone": {
    "default": BookCircleArrowRightIconDefaultDuotone,
    "light": BookCircleArrowRightIconLightDuotone,
    "regular": BookCircleArrowRightIconRegularDuotone,
    "thin": BookCircleArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": BookCircleArrowRightIconLightSharp,
    "regular": BookCircleArrowRightIconRegularSharp,
    "solid": BookCircleArrowRightIconSolidSharp,
    "thin": BookCircleArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookCircleArrowRightIconLightSharpDuotone,
    "regular": BookCircleArrowRightIconRegularSharpDuotone,
    "solid": BookCircleArrowRightIconSolidSharpDuotone,
    "thin": BookCircleArrowRightIconThinSharpDuotone,
  },
};

export const BookCircleArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
