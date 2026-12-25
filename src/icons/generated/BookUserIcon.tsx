import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BookUserIconLight as BookUserIconLightClassic, BookUserIconRegular as BookUserIconRegularClassic, BookUserIconSolid as BookUserIconSolidClassic, BookUserIconThin as BookUserIconThinClassic } from "../static/classic/b.js";
import { BookUserIconDefault as BookUserIconDefaultDuotone, BookUserIconLight as BookUserIconLightDuotone, BookUserIconRegular as BookUserIconRegularDuotone, BookUserIconThin as BookUserIconThinDuotone } from "../static/duotone/b.js";
import { BookUserIconLight as BookUserIconLightSharp, BookUserIconRegular as BookUserIconRegularSharp, BookUserIconSolid as BookUserIconSolidSharp, BookUserIconThin as BookUserIconThinSharp } from "../static/sharp/b.js";
import { BookUserIconLight as BookUserIconLightSharpDuotone, BookUserIconRegular as BookUserIconRegularSharpDuotone, BookUserIconSolid as BookUserIconSolidSharpDuotone, BookUserIconThin as BookUserIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BookUserIconLightClassic,
    "regular": BookUserIconRegularClassic,
    "solid": BookUserIconSolidClassic,
    "thin": BookUserIconThinClassic,
  },
  "duotone": {
    "default": BookUserIconDefaultDuotone,
    "light": BookUserIconLightDuotone,
    "regular": BookUserIconRegularDuotone,
    "thin": BookUserIconThinDuotone,
  },
  "sharp": {
    "light": BookUserIconLightSharp,
    "regular": BookUserIconRegularSharp,
    "solid": BookUserIconSolidSharp,
    "thin": BookUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": BookUserIconLightSharpDuotone,
    "regular": BookUserIconRegularSharpDuotone,
    "solid": BookUserIconSolidSharpDuotone,
    "thin": BookUserIconThinSharpDuotone,
  },
};

export const BookUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
