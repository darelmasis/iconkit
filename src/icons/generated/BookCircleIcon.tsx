import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookCircleIconLight as BookCircleIconLightClassic, BookCircleIconRegular as BookCircleIconRegularClassic, BookCircleIconSolid as BookCircleIconSolidClassic, BookCircleIconThin as BookCircleIconThinClassic } from "../static/classic/b.js";
import { BookCircleIconDefault as BookCircleIconDefaultDuotone, BookCircleIconLight as BookCircleIconLightDuotone, BookCircleIconRegular as BookCircleIconRegularDuotone, BookCircleIconThin as BookCircleIconThinDuotone } from "../static/duotone/b.js";
import { BookCircleIconLight as BookCircleIconLightSharp, BookCircleIconRegular as BookCircleIconRegularSharp, BookCircleIconSolid as BookCircleIconSolidSharp, BookCircleIconThin as BookCircleIconThinSharp } from "../static/sharp/b.js";
import { BookCircleIconLight as BookCircleIconLightSharpDuotone, BookCircleIconRegular as BookCircleIconRegularSharpDuotone, BookCircleIconSolid as BookCircleIconSolidSharpDuotone, BookCircleIconThin as BookCircleIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookCircleIconLightClassic,
    "regular": BookCircleIconRegularClassic,
    "solid": BookCircleIconSolidClassic,
    "thin": BookCircleIconThinClassic,
  },
  "duotone": {
    "default": BookCircleIconDefaultDuotone,
    "light": BookCircleIconLightDuotone,
    "regular": BookCircleIconRegularDuotone,
    "thin": BookCircleIconThinDuotone,
  },
  "sharp": {
    "light": BookCircleIconLightSharp,
    "regular": BookCircleIconRegularSharp,
    "solid": BookCircleIconSolidSharp,
    "thin": BookCircleIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookCircleIconLightSharpDuotone,
    "regular": BookCircleIconRegularSharpDuotone,
    "solid": BookCircleIconSolidSharpDuotone,
    "thin": BookCircleIconThinSharpDuotone,
  },
};

export const BookCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
