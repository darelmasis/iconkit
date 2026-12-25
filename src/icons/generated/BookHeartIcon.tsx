import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookHeartIconLight as BookHeartIconLightClassic, BookHeartIconRegular as BookHeartIconRegularClassic, BookHeartIconSolid as BookHeartIconSolidClassic, BookHeartIconThin as BookHeartIconThinClassic } from "../static/classic/b.js";
import { BookHeartIconDefault as BookHeartIconDefaultDuotone, BookHeartIconLight as BookHeartIconLightDuotone, BookHeartIconRegular as BookHeartIconRegularDuotone, BookHeartIconThin as BookHeartIconThinDuotone } from "../static/duotone/b.js";
import { BookHeartIconLight as BookHeartIconLightSharp, BookHeartIconRegular as BookHeartIconRegularSharp, BookHeartIconSolid as BookHeartIconSolidSharp, BookHeartIconThin as BookHeartIconThinSharp } from "../static/sharp/b.js";
import { BookHeartIconLight as BookHeartIconLightSharpDuotone, BookHeartIconRegular as BookHeartIconRegularSharpDuotone, BookHeartIconSolid as BookHeartIconSolidSharpDuotone, BookHeartIconThin as BookHeartIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookHeartIconLightClassic,
    "regular": BookHeartIconRegularClassic,
    "solid": BookHeartIconSolidClassic,
    "thin": BookHeartIconThinClassic,
  },
  "duotone": {
    "default": BookHeartIconDefaultDuotone,
    "light": BookHeartIconLightDuotone,
    "regular": BookHeartIconRegularDuotone,
    "thin": BookHeartIconThinDuotone,
  },
  "sharp": {
    "light": BookHeartIconLightSharp,
    "regular": BookHeartIconRegularSharp,
    "solid": BookHeartIconSolidSharp,
    "thin": BookHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookHeartIconLightSharpDuotone,
    "regular": BookHeartIconRegularSharpDuotone,
    "solid": BookHeartIconSolidSharpDuotone,
    "thin": BookHeartIconThinSharpDuotone,
  },
};

export const BookHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
